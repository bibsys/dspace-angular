import {
  AsyncPipe,
  NgClass,
  NgIf,
} from '@angular/common';
import {
  Component,
  inject,
} from '@angular/core';
import {
  RouterLink,
  RouterLinkActive,
} from '@angular/router';
import { NgbDropdownModule } from '@ng-bootstrap/ng-bootstrap';
import { TranslateModule } from '@ngx-translate/core';

import { DSONameService } from '../../../../../app/core/breadcrumbs/dso-name.service';
import {
  fadeInOut,
  fadeOut,
} from '../../../../../app/shared/animations/fade';
import { AuthNavMenuComponent as BaseComponent } from '../../../../../app/shared/auth-nav-menu/auth-nav-menu.component';
import { ThemedUserMenuComponent } from '../../../../../app/shared/auth-nav-menu/user-menu/themed-user-menu.component';
import { ThemedLogInComponent } from '../../../../../app/shared/log-in/themed-log-in.component';
import { BrowserOnlyPipe } from '../../../../../app/shared/utils/browser-only.pipe';

/**
 * UCLouvain version of the {@link AuthNavMenuComponent}:
 * displays the name of the authenticated user next to the user icon.
 */
@Component({
  selector: 'ds-themed-auth-nav-menu',
  templateUrl: './auth-nav-menu.component.html',
  styleUrls: ['./auth-nav-menu.component.scss', '../../../../../app/shared/auth-nav-menu/auth-nav-menu.component.scss'],
  animations: [fadeInOut, fadeOut],
  standalone: true,
  imports: [
    NgClass,
    NgIf,
    NgbDropdownModule,
    ThemedLogInComponent,
    RouterLink,
    RouterLinkActive,
    ThemedUserMenuComponent,
    AsyncPipe,
    TranslateModule,
    BrowserOnlyPipe,
  ],
})
export class AuthNavMenuComponent extends BaseComponent {

  public dsoNameService = inject(DSONameService);
}
