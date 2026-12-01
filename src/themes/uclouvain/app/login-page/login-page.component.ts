import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

import { LoginPageComponent as BaseComponent } from '../../../../app/login-page/login-page.component';
import { ThemedLoadingComponent } from '../../../../app/shared/loading/themed-loading.component';
import { ThemedLogInComponent } from '../../../../app/shared/log-in/themed-log-in.component';

/**
 * UCLouvain version of the login page: shows "DIAL.num" instead of the DSpace logo
 */
@Component({
  selector: 'ds-themed-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss'],
  standalone: true,
  imports: [ThemedLoadingComponent, ThemedLogInComponent, TranslateModule, NgIf],
})
export class LoginPageComponent extends BaseComponent {
}
