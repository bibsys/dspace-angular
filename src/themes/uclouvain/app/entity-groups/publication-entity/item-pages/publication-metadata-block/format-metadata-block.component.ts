import { AsyncPipe, NgForOf, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Context } from '../../../../../../../app/core/shared/context.model';
import { ViewMode } from '../../../../../../../app/core/shared/view-mode.model';
import { listableMetadataBlockComponent } from '../listable-metadata-block.decorator';
import { AbstractMetadataBlockComponent } from './abstract-metadata-block.component';

@listableMetadataBlockComponent('*', ViewMode.StandalonePage, Context.Any, '*', 12)
@Component({
  template: `
      <ng-container *ngIf="item.hasMetadata(mdField)">
          <dt>{{ 'item.page.details.label.format' | translate }}</dt>
          <dd>
              <div *ngFor="let mdValue of item.allMetadataValues(mdField)" class="ml-2">
                  <i class="fas fa-arrow-turn-up fa-rotate-90 mr-2"></i>{{ vocabularyTranslate(mdValue) | async }}
              </div>
          </dd>
      </ng-container>
  `,
  standalone: true,
  imports: [NgIf, TranslateModule, AsyncPipe, NgForOf]
})
export class FormatMetadataBlockComponent extends AbstractMetadataBlockComponent {

  protected mdField: string = "dc.format";

  protected getMetadataField(): string {
    return this.mdField;
  }
}
