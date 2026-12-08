import { NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Context } from '../../../../../../../app/core/shared/context.model';
import { ViewMode } from '../../../../../../../app/core/shared/view-mode.model';
import { isNotEmpty } from '../../../../../../../app/shared/empty.util';
import { listableMetadataBlockComponent } from '../listable-metadata-block.decorator';
import { AbstractMetadataBlockComponent } from './abstract-metadata-block.component';


@listableMetadataBlockComponent('*', ViewMode.StandalonePage, Context.Any, '*', 22)
@Component({
  template: `
      <ng-container *ngIf="isNotEmpty(identifier)">
          <dt>{{ 'item.page.details.label.identifier-other' | translate }}</dt>
          <dd>{{ identifier }}</dd>
      </ng-container>`,
  standalone: true,
  imports: [NgIf, TranslateModule]
})
export class IdentifierOtherMetadataBlockComponent extends AbstractMetadataBlockComponent implements OnInit {

  protected identifier: string;
  protected readonly isNotEmpty = isNotEmpty;

  ngOnInit() {
    this.identifier = this.item.firstMetadataValue("dc.identifier.other");
  }

}
