import { NgFor, NgIf } from "@angular/common";
import { Component, Input, OnInit } from "@angular/core";
import { Params, RouterLink } from '@angular/router';
import { Item } from "src/app/core/shared/item.model";
import { MetadataValue } from '../../../../../../../../app/core/shared/metadata.models';
import { SearchService } from '../../../../../../../../app/core/shared/search/search.service';
import { addOperatorToFilterValue } from '../../../../../../../../app/shared/search/search.utils';

/**
 * Custom component to display the collection names of an item.
 */
@Component({
  selector: 'ds-item-page-collection-name-field',
  template: `
    <ul class="fa-ul ml-5">
        <li *ngFor="let c of collections">
            <span class="fa-li"><i class="fas fa-layer-group"></i></span>
            <a *ngIf="searchEnabled" [routerLink]="searchLink" [queryParams]="buildQueryParam(c)">{{ c.value }}</a>
            <ng-container *ngIf="!searchEnabled">{{ c.value }}</ng-container>
        </li>
    </ul>
    `,
  standalone: true,
  imports: [
    NgFor,
    RouterLink,
    NgIf,
  ]
})
export class ItemPageCollectionNameFieldComponent implements OnInit {

  /** The item to extract the collection names for. */
  @Input() item: Item;
  @Input() searchEnabled: boolean = false;
  @Input() searchTerm: string;

  protected collections: MetadataValue[];
  protected searchLink: string;

  constructor(
    protected searchService: SearchService
  ) { }

  ngOnInit(): void {
    this.collections = this.item.allMetadata('publication.collection.name');
    this.searchLink = this.searchService.getSearchLink();
  }

  protected buildQueryParam(metadata: MetadataValue): Params {
    const filterValue = metadata.authority && !metadata.isVirtual
      ? addOperatorToFilterValue(metadata.authority, 'authority')
      : addOperatorToFilterValue(metadata.value, 'equals');
    return { ['f.' + this.searchTerm]: filterValue };
  }
}
