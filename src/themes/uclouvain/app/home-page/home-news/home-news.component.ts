import {
  AsyncPipe,
  NgIf,
} from '@angular/common';
import { Component } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

import { HomeNewsComponent as BaseComponent } from '../../../../../app/home-page/home-news/home-news.component';
import { ThemedTextSectionComponent } from '../../../../../app/shared/explore/section-component/text-section/themed-text-section.component';
import { ThemedSearchFormComponent } from '../../../../../app/shared/search-form/themed-search-form.component';
import { HomeCollectionsComponent } from '../home-collections/home-collections.component';

@Component({
  selector: 'ds-themed-home-news',
  styleUrls: ['./home-news.component.scss'],
  templateUrl: './home-news.component.html',
  standalone: true,
  imports: [
    ThemedTextSectionComponent,
    ThemedSearchFormComponent,
    TranslateModule,
    AsyncPipe,
    NgIf,
    HomeCollectionsComponent,
  ],
})

/**
 * Component to render the news section (hero) on the home page:
 * centered title and a main search bar over a background image.
 */
export class HomeNewsComponent extends BaseComponent {}
