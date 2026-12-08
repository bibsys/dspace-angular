import { NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Context } from '../../../../../../../app/core/shared/context.model';
import { ViewMode } from '../../../../../../../app/core/shared/view-mode.model';
import { listableMetadataBlockComponent } from '../listable-metadata-block.decorator';
import { AbstractMetadataBlockComponent } from './abstract-metadata-block.component';

@listableMetadataBlockComponent('*', ViewMode.StandalonePage, Context.Any, '*', 16)
@Component({
  template: `
      <ng-container *ngIf="item.hasMetadata('lom.educational.typicalAgeRange')">
          <dt>{{ 'item.page.details.label.typical-age-range' | translate }}</dt>
          <dd>
              <div *ngFor="let level of item.allMetadataValues('lom.educational.typicalAgeRange')" class="text-muted font-italic">
                  <i class="fas fa-turn-up fa-rotate-90 mr-2"></i>{{ level }}
              </div>
          </dd>
      </ng-container>
  `,
  standalone: true,
  imports: [NgFor, NgIf, TranslateModule]
})
export class TypicalAgeRangeMetadataBlockComponent extends AbstractMetadataBlockComponent {}
