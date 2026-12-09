import { NgForOf, NgIf, } from '@angular/common';
import { Component, Input, OnInit, } from '@angular/core';
import { Params, RouterLink, } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { Item } from 'src/app/core/shared/item.model';
import { MetadataValue } from 'src/app/core/shared/metadata.models';

import { SearchService } from '../../../../../../app/core/shared/search/search.service';
import { addOperatorToFilterValue } from '../../../../../../app/shared/search/search.utils';

/**
 * Component to render the author list for a given item using the following rules:
 * - If there are 5 authors or less, just display all the authors.
 * - If there are more than 5 authors, display the first 4 and the last one.
 *  Also add an 'et.al.' at the end of the list to indicate that there are more authors not displayed.
 *
 * @author Michaël Pourbaix (michael.pourbaix@uclouvain.be)
 */
@Component({
  selector: 'ds-author-format-display',
  template: `<div class="d-flex align-items-center">
        <span *ngIf="authorList.length === 0">{{ 'item.page.author.empty' | translate }}</span>
        <ng-container *ngFor="let author of authorList; index as i; let last=last;">
          <a *ngIf="searchEnabled" [routerLink]="[searchLink]" [queryParams]="authorParams[i]">{{ author.value }}</a>
          <span *ngIf="!searchEnabled">{{ author.value }}</span>
          <span *ngIf="!last" class="mx-1">;</span>
        </ng-container>
        <ng-container *ngIf="hasEtal">
            <span class="mx-1">;</span>
            <span>et.al.</span>
        </ng-container>
    </div>`,
  standalone: true,
  imports: [NgForOf, NgIf, TranslateModule, RouterLink],
})
export class AuthorFormatDisplayComponent implements OnInit {
  @Input() item: Item;
  @Input() searchEnabled: boolean = false;
  @Input() searchTerm: string = 'author';

  protected searchLink: string;
  protected authorField = 'dc.contributor.author';
  protected authorList: MetadataValue[] = [];
  protected authorParams: Params[] = [];
  protected hasEtal = false;

  constructor(
    protected searchService: SearchService
  ) {
  }

  ngOnInit(): void {
    let authors = this.item.allMetadata(this.authorField);
    if (authors.length > 5) {
      authors = [...authors.slice(0, 4), authors[authors.length - 1]];
      this.hasEtal = true;
    }
    this.hasEtal = this.hasEtal || this.item.firstMetadataValue("dc.contributor.etal") === "true";
    this.authorList = authors;
    this.searchLink = this.searchService.getSearchLink();
    this.authorParams = authors.map((author) => this.buildSearchParams(author));
  }

  /**
   * Build the query params of the search link for an author: a new search with this author as
   * the only criterion.
   */
  private buildSearchParams(author: MetadataValue): Params {
    // Same value format as `getFacetValueForType()` when the facet has no search link.
    const filterValue = author.authority && !author.isVirtual
      ? addOperatorToFilterValue(author.authority, 'authority')
      : addOperatorToFilterValue(author.value, 'equals');
    return { ['f.' + this.searchTerm]: filterValue };
  }
}
