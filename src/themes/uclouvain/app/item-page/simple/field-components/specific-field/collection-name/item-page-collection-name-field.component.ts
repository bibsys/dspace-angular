import { NgFor } from "@angular/common";
import { Component, Input, OnInit } from "@angular/core";
import { Item } from "src/app/core/shared/item.model";

/**
 * Custom component to display the collection names of an item.
 */
@Component({
  selector: 'ds-item-page-collection-name-field',
  template: `
    <div *ngFor="let collection of collections">
      <span>{{ collection }}</span>
    </div>
    `,
  standalone: true,
  imports: [
    NgFor,
  ]
})
export class ItemPageCollectionNameFieldComponent implements OnInit {

  /** The item to extract the collection names for. */
  @Input() item: Item;

  protected collections: string[];

  ngOnInit(): void {
    this.collections = this.item.allMetadataValues('publication.collection.name');
  }
}
