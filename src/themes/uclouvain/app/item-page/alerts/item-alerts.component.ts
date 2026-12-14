import {
  AsyncPipe,
  NgIf,
} from '@angular/common';
import {
  Component,
  OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import {
  concatMap,
  map,
  Observable,
  of,
} from 'rxjs';

import { AuthorizationDataService } from '../../../../../app/core/data/feature-authorization/authorization-data.service';
import { PaginatedList } from '../../../../../app/core/data/paginated-list.model';
import { RemoteData } from '../../../../../app/core/data/remote-data';
import { getFirstCompletedRemoteData } from '../../../../../app/core/shared/operators';
import { CorrectionTypeDataService } from '../../../../../app/core/submission/correctiontype-data.service';
import { WorkflowItem } from '../../../../../app/core/submission/models/workflowitem.model';
import { WorkspaceItem } from '../../../../../app/core/submission/models/workspaceitem.model';
import { WorkflowItemDataService } from '../../../../../app/core/submission/workflowitem-data.service';
import { WorkspaceitemDataService } from '../../../../../app/core/submission/workspaceitem-data.service';
import { ClaimedTaskDataService } from '../../../../../app/core/tasks/claimed-task-data.service';
import { ClaimedTask } from '../../../../../app/core/tasks/models/claimed-task-object.model';
import { ItemAlertsComponent as BaseComponent } from '../../../../../app/item-page/alerts/item-alerts.component';
import { AlertComponent } from '../../../../../app/shared/alert/alert.component';
import { AlertType } from '../../../../../app/shared/alert/alert-type';
import { DsoWithdrawnReinstateModalService } from '../../../../../app/shared/dso-page/dso-withdrawn-reinstate-service/dso-withdrawn-reinstate-modal.service';
import { isNotEmpty } from '../../../../../app/shared/empty.util';

/**
 * Alert displayed when the item is not archived yet (submission or validation in progress).
 */
interface InProgressAlert {
  type: AlertType;
  messageKey: string;
}

@Component({
  selector: 'ds-themed-item-alerts',
  templateUrl: './item-alerts.component.html',
  standalone: true,
  imports: [
    AlertComponent,
    NgIf,
    TranslateModule,
    RouterLink,
    AsyncPipe,
  ],
})
export class ItemAlertsComponent extends BaseComponent implements OnInit {

  /**
   * The alert to display when the item is in submission (workspace) or in validation (workflow).
   * Undefined when the item is archived or withdrawn.
   */
  inProgressAlert$: Observable<InProgressAlert>;

  constructor(
    protected authService: AuthorizationDataService,
    protected dsoWithdrawnReinstateModalService: DsoWithdrawnReinstateModalService,
    protected correctionTypeDataService: CorrectionTypeDataService,
    protected workspaceItemDataService: WorkspaceitemDataService,
    protected workflowItemDataService: WorkflowItemDataService,
    protected claimedTaskDataService: ClaimedTaskDataService,
  ) {
    super(authService, dsoWithdrawnReinstateModalService, correctionTypeDataService);
  }

  ngOnInit(): void {
    if (!this.item.isArchived && !this.item.isWithdrawn) {
      this.inProgressAlert$ = this.workspaceItemDataService.findByItem(this.item.uuid, true).pipe(
        getFirstCompletedRemoteData(),
        concatMap((workspaceRD: RemoteData<WorkspaceItem>) => {
          if (workspaceRD.hasFailed) {
            return of({ type: AlertType.Error, messageKey: 'item.alerts.status-error' });
          }
          if (isNotEmpty(workspaceRD.payload)) {
            return of({ type: AlertType.Warning, messageKey: 'item.alerts.workspace' });
          }
          // No workspace item: look for a workflow item.
          return this.getWorkflowItemAlert();
        }),
      );
    }
  }

  /**
   * Look for a workflow item linked to the item, only called when no workspace item was found.
   */
  private getWorkflowItemAlert(): Observable<InProgressAlert> {
    return this.workflowItemDataService.findByItem(this.item.uuid, true).pipe(
      getFirstCompletedRemoteData(),
      concatMap((workflowRD: RemoteData<WorkflowItem>) => {
        if (workflowRD.hasFailed) {
          return of({ type: AlertType.Error, messageKey: 'item.alerts.status-error' });
        }
        if (isNotEmpty(workflowRD.payload)) {
          return this.getWorkflowAlert(workflowRD.payload);
        }
        // Neither workspace nor workflow: e.g. an older version un-archived by versioning.
        return of(undefined);
      }),
    );
  }

  /**
   * Distinguish a workflow item waiting to be claimed from one being reviewed.
   */
  private getWorkflowAlert(workflowItem: WorkflowItem): Observable<InProgressAlert> {
    return this.claimedTaskDataService.findListByHref(workflowItem._links.claimedTasks.href, {}, false).pipe(
      getFirstCompletedRemoteData(),
      map((rd: RemoteData<PaginatedList<ClaimedTask>>) => {
        if (rd.hasFailed) {
          return { type: AlertType.Error, messageKey: 'item.alerts.status-error' };
        }
        return isNotEmpty(rd.payload?.page)
          ? { type: AlertType.Warning, messageKey: 'item.alerts.workflow' }
          : { type: AlertType.Warning, messageKey: 'item.alerts.workflow-unclaimed' };
      }),
    );
  }
}
