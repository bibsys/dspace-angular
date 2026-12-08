import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import { Context } from '../../../../../../../app/core/shared/context.model';
import { ViewMode } from '../../../../../../../app/core/shared/view-mode.model';
import { listableMetadataBlockComponent } from '../listable-metadata-block.decorator';
import { AbstractMetadataBlockComponent } from './abstract-metadata-block.component';

@listableMetadataBlockComponent('*', ViewMode.StandalonePage, Context.Any, '*', 16)
@Component({
  template: `
      <ng-container *ngIf="item.hasMetadata(mdField)">
          <dt>{{ 'item.page.details.label.typical-age-range' | translate }}</dt>
          <dd>
              <div *ngFor="let mdValue of item.allMetadataValues(mdField)" class="ml-2">
                  <i class="fas fa-arrow-turn-up fa-rotate-90 mr-2"></i>{{ vocabularyTranslate(mdValue) | async }}
              </div>
          </dd>
      </ng-container>
  `,
  standalone: true,
  imports: [NgFor, NgIf, TranslateModule, AsyncPipe]
})
export class TypicalAgeRangeMetadataBlockComponent extends AbstractMetadataBlockComponent {

  protected mdField: string = "lom.educational.typicalAgeRange";

  protected getMetadataField(): string {
    return this.mdField;
  }
}
