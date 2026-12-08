import { Component, Input, OnInit } from "@angular/core";
import { Params, RouterLink } from '@angular/router';
import { Item } from "src/app/core/shared/item.model";
import { MetadataValue } from "src/app/core/shared/metadata.models";
import { isEmpty, isNotEmpty } from "src/app/shared/empty.util";
import { PLACEHOLDER_PARENT_METADATA } from "src/app/shared/form/builder/ds-dynamic-form-ui/ds-dynamic-form-constants";
import { AsyncPipe, NgFor, NgIf } from "@angular/common";
import { ItemLinkViewComponent } from "src/themes/uclouvain/app/shared/item-link-view/item-link-view.component";
import { NgbTooltipModule } from "@ng-bootstrap/ng-bootstrap";
import { TranslateModule } from "@ngx-translate/core";
import { BehaviorSubject, map, Observable, of, switchMap } from "rxjs";
import { VocabularyService } from "src/app/core/submission/vocabularies/vocabulary.service";
import { VocabularyEntry } from "src/app/core/submission/vocabularies/models/vocabulary-entry.model";
import { Collection } from '../../../../../../../../../../app/core/shared/collection.model';
import { SearchService } from '../../../../../../../../../../app/core/shared/search/search.service';
import { addOperatorToFilterValue } from '../../../../../../../../../../app/shared/search/search.utils';
import { VarDirective } from '../../../../../../../../../../app/shared/utils/var.directive';

/**
 * Renders a list of element for an author.
 * Authors are displayed using a specific set of rules:
 * - First, display the first, last and all the co-last authors.
 * - Count the number of displayed author.
 * - If the limit is not reached, display more authors until it is.
 * - When the limit is reached, display all the remaining UCLouvain authors.
 *
 * @author Michaël Pourbaix (michael.pourbaix@uclouvain.be)
 */
@Component({
  selector: 'ds-item-page-author-list-element',
  templateUrl: './item-page-author-list-element.component.html',
  styleUrls: ['./item-page-author-list-element.component.scss'],
  standalone: true,
  imports: [
    NgIf,
    ItemLinkViewComponent,
    NgbTooltipModule,
    TranslateModule,
    NgFor,
    AsyncPipe,
    VarDirective,
    RouterLink,
  ],
})
export class ItemPageAuthorListElementComponent implements OnInit {

  @Input() item: Item;
  @Input() metadataField = 'dc.contributor.author';
  @Input() displayLimit = 5;
  @Input() searchEnabled = false;
  @Input() searchTerm: string = 'author';

  protected displayAll: BehaviorSubject<boolean> = new BehaviorSubject(false);
  protected authorsToDisplay: AuthorListElement[] = [];
  protected canExpand = false;
  protected hasEtal = false;
  protected roleEntries: VocabularyEntry[];
  protected searchLink: string;

  protected readonly CO_LAST_AUTHOR_ROLE = 'co_last_author';
  protected readonly UCLOUVAIN_INSTITUTION = 'uclouvain';

  constructor(
    protected vocabularyService: VocabularyService,
    protected searchService: SearchService
  ) {}

  ngOnInit(): void {
    this.searchLink = this.searchService.getSearchLink();
    this.hasEtal = this.item.firstMetadataValue('dc.contributor.etal') === 'true';
    let authorsMvs = this.item.allMetadata(this.metadataField);

    this.canExpand = !(authorsMvs.length <= this.displayLimit);
    this.authorsToDisplay = authorsMvs.map(author => new AuthorListElement(this.item, author, this.canExpand ? undefined : of(true)));

    if (this.canExpand) {
      let displayedElements = 0;
      // Set display to true if the author is first, last or a co-last author.
      this.authorsToDisplay.filter((author, index, array) => index === 0 || index === (array.length-1) || this.isCoLastAuthor(author))
        .forEach(author => {
          displayedElements++;
          author.displayed = of(true);
        });
      // Loop over remaining authors that are not yet displayed.
      this.authorsToDisplay.filter((author) => isEmpty(author.displayed))
        .forEach((author) => {
          // Till the limit is reached, add authors. Even if limit is reached, an UCLouvain author must always be displayed.
          if ((displayedElements < this.displayLimit) || this.isUCLouvainAuthor(author)) {
            author.displayed = of(true);
            displayedElements++;
          } else {
            // If the author is not from UCLouvain and the limit is already reached, then set to the display toggle state.
            author.displayed = this.displayAll;
          }
        });
    }
  }

  protected buildQueryParam(metadata: MetadataValue): Params {
    const filterValue = metadata.authority && !metadata.isVirtual
      ? addOperatorToFilterValue(metadata.authority, 'authority')
      : addOperatorToFilterValue(metadata.value, 'equals');
    return { ['f.' + this.searchTerm]: filterValue };
  }

  /** Checks if an author has the right role to be considered 'co-last author'. */
  isCoLastAuthor(author: AuthorListElement): boolean {
    return isNotEmpty(author.role) && (author.role === this.CO_LAST_AUTHOR_ROLE);
  }

  isUCLouvainAuthor(author: AuthorListElement): boolean {
    return isNotEmpty(author.institution) && (author.institution.toLowerCase() === this.UCLOUVAIN_INSTITUTION);
  }

  /**
   * Browse all role entries to find the right display role for a given role string.
   * If no matching role is found, return the string as is.
   * If a matching role is found, return the display version of it.
   *
   * @param role The role value to get a display version of.
   * @returns The display version of the role if found, else the given value.
   */
  getDisplayRole(role: string): string {
    return this.roleEntries?.find(entry => entry.value === role)?.display || role;
  }

  expandView() {
    this.displayAll.next(true);
  }

  shortenView() {
    this.displayAll.next(false);
  }

  /**
   * Check if a field is considered as not empty and should be displayed.
   * If string, we do a classic isNotEmpty check plus we check that the field is not a placeholder.
   * If metadataValue object, classic isNotEmpty + recursive check of the value.
   *
   * @param value The value to check.
   * @returns If the value is not empty and not equal to the placeholder.
   */
  protected isNotEmpty(value: any): boolean {
    if (typeof value == 'string') {
      return isNotEmpty(value) && ((value as string) !== PLACEHOLDER_PARENT_METADATA);
    } else if (value instanceof MetadataValue) {
      return isNotEmpty(value) && this.isNotEmpty((value as MetadataValue)?.value);
    }
    return isNotEmpty(value);
  }
}

/**
 * Class to link an author metadata value with a 'display' state.
 */
class AuthorListElement {
  mv: MetadataValue;
  displayed: Observable<boolean>;
  place: number;
  hasAuthority: boolean;
  role: string;
  institution: string;

  constructor(item: Item, mv: MetadataValue, displayed: Observable<boolean> = undefined) {
    this.mv = mv;
    this.displayed = displayed;
    this.place = mv.place;
    this.hasAuthority = isNotEmpty(mv.authority);
  }
}
