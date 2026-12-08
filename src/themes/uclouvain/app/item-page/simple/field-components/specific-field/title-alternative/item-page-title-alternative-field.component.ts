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
    <div *ngFor="let title of titles">
      <span *ngIf="title.language" class="pr-1 text-nowrap font-italic text-muted">
        ({{ title.language }})
      </span>
      <span>{{ title.value }}</span>
    </div>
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
