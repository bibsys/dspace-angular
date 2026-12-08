import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Context } from '../../../../../../../app/core/shared/context.model';
import { ViewMode } from '../../../../../../../app/core/shared/view-mode.model';
import { listableMetadataBlockComponent } from '../listable-metadata-block.decorator';
import { AbstractMetadataBlockComponent } from './abstract-metadata-block.component';

@listableMetadataBlockComponent('*', ViewMode.StandalonePage, Context.Any, '*', 12)
@Component({
  template: `
      <ng-container *ngIf="item.hasMetadata('dc.format')">
          <dt>{{ 'item.page.details.label.format' | translate }}</dt>
          <dd>{{ item.allMetadataValues('dc.format').join(', ') }}</dd>
      </ng-container>
  `,
  standalone: true,
  imports: [NgIf, TranslateModule]
})
export class FormatMetadataBlockComponent extends AbstractMetadataBlockComponent {}
