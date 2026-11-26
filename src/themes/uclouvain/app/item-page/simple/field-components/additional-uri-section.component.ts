import {
  NgFor,
  NgIf,
} from '@angular/common';
import {
  Component,
  Input,
  OnInit,
} from '@angular/core';
import { Item } from 'src/app/core/shared/item.model';
import { PLACEHOLDER_VALUE } from 'src/app/core/shared/metadata.utils';
import { isNotEmpty } from 'src/app/shared/empty.util';

@Component({
  selector: 'ds-item-page-additional-uri-section',
  template: `
    <ul *ngIf="links.length > 0" class="list-unstyled mb-0">
      <li *ngFor="let link of links" class="mb-2">
        <a class="additional-link" [href]="link.url" target="_blank" rel="noopener noreferrer">
          <i class="fas fa-arrow-up-right-from-square fa-sm mr-2"></i>{{ link.title }}
        </a>
      </li>
    </ul>
  `,
  standalone: true,
  imports: [
    NgFor,
    NgIf,
  ],
})
export class AdditionalUriSectionComponent implements OnInit {

  @Input() item: Item;
  protected links: { url: string, title: string }[] = [];

  ngOnInit(): void {
    const uris: string[] = this.item.allMetadataValues('dc.additional.uri');
    const titles: string[] = this.item.allMetadataValues('dc.additional.title');

    this.links = uris
      .map((uri: string, index: number) => ({
        url: uri,
        title: (isNotEmpty(titles[index]) && titles[index] !== PLACEHOLDER_VALUE) ? titles[index] : uri,
      }))
      .filter((link) => isNotEmpty(link.url));
  }
}
