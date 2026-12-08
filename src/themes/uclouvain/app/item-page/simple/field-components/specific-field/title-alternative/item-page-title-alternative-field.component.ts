import { NgFor, NgIf } from "@angular/common";
import { Component, Input, OnInit } from "@angular/core";
import { Item } from "src/app/core/shared/item.model";
import { MetadataValue } from "src/app/core/shared/metadata.models";

/**
 * Custom component to display the alternative titles of an item and their language.
 */
@Component({
  selector: 'ds-item-page-title-alternative-field',
  template: `
    <ul class="fa-ul ml-5">
        <li *ngFor="let t of titles">
            <span class="fa-li"><i class="fas fa-arrow-turn-up fa-rotate-90"></i></span>
            <span *ngIf="t.language" class="pr-1 text-nowrap font-italic text-muted">({{ t.language }})</span>
            <span>{{ t.value }}</span>
        </li>
    </ul>
    `,
  standalone: true,
  imports: [
    NgFor,
    NgIf,
  ]
})
export class ItemPageTitleAlternativeFieldComponent implements OnInit {

  /** The item to extract the alternative titles for. */
  @Input() item: Item;

  protected titles: MetadataValue[];

  ngOnInit(): void {
    this.titles = this.item.allMetadata('dc.title.alternative');
  }
}
