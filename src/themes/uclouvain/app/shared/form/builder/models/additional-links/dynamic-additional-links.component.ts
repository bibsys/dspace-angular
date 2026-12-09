import {Component, Inject} from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';
import {
  inlineLabeledGroupContentComponent
} from "../../../../../../../../app/shared/form/builder/ds-dynamic-form-ui/models/relation-inline-labeled-group/dynamic-relation-inline-labeled-group.decorator";
import {ChipsItem} from "../../../../../../../../app/shared/form/chips/models/chips-item.model";
import {PLACEHOLDER_VALUE} from "../../../../../../../../app/core/shared/metadata.utils";
import { TruncatePipe } from '../../../../../../../../app/shared/utils/truncate.pipe';


@inlineLabeledGroupContentComponent('dc.additional.uri')
@Component({
  selector: 'ds-dynamic-additional-links',
  templateUrl: './dynamic-additional-links.component.html',
  standalone: true,
  imports: [TranslateModule, TruncatePipe,],
})
export class DsDynamicAdditionalLinksComponent {

  chip: ChipsItem = null;

  constructor(@Inject('chip') chip: ChipsItem) {
    this.chip = chip;
  }

  getValue(chip: ChipsItem, metadata: string): string {
    const value = chip.item[metadata]?.value ?? chip.item[metadata];
    return value !== PLACEHOLDER_VALUE ? value : null;
  }
}
