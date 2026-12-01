import {
  NgForOf,
  NgIf,
} from '@angular/common';
import { Component } from '@angular/core';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { TranslateModule } from '@ngx-translate/core';

import { LangSwitchComponent as BaseComponent } from '../../../../../app/shared/lang-switch/lang-switch.component';

@Component({
  selector: 'ds-themed-lang-switch',
  styleUrls: ['./lang-switch.component.scss', '../../../../../app/shared/lang-switch/lang-switch.component.scss'],
  templateUrl: './lang-switch.component.html',
  imports: [
    NgIf,
    TranslateModule,
    NgbDropdownModule,
    NgForOf,
  ],
  standalone: true,
})
export class LangSwitchComponent extends BaseComponent {

  currentLangCode(): string {
    return this.activeLangs.find((MyLangConfig) => MyLangConfig.code === this.translate.currentLang).code;
  }
}
