import { Component, Input, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { Item } from 'src/app/core/shared/item.model';
import { hasValue, isNotEmpty } from 'src/app/shared/empty.util';
import { DSpaceObject } from 'src/app/core/shared/dspace-object.model';
import { getResourceTypeValueFor } from 'src/app/core/cache/object-cache.reducer';
import { AsyncPipe, NgClass, NgForOf, NgIf } from '@angular/common';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { VocabularyTranslationService } from '../../../../core/vocabulary-translation.service';

@Component({
    selector: 'ds-custom-type-badge',
    template: `<ng-container *ngIf='entityType || publicationTypes.length > 0'>
        <span class='badge text-muted font-weight-bold py-1 px-2 mr-2' [ngClass]=[customStyle] *ngIf='isNotEmpty(entityType)'> {{ entityType | translate }} </span>
        <span class='badge text-muted font-weight-bold py-1 px-2 mr-2' [ngClass]=[customStyle] *ngFor='let pubType of publicationTypes'>
            <ng-container *ngIf='isNotEmpty(entityType)'> / </ng-container>{{ pubType | async }}
        </span>
    </ng-container>`,
    styles: ['span {font-size: 0.8rem; line-height: 1.5; box-shadow: rgba(0, 0, 0, 0.1) 0px 0px 0px 1px; background-color: var(--bs-light);}'],
    standalone: true,
  imports: [
    NgIf,
    TranslateModule,
    NgClass,
    AsyncPipe,
    NgForOf
  ]
})
export class CustomTypeBadgeComponent implements OnInit {

    private static TYPE_FIELD = 'dc.type';

    @Input() object: DSpaceObject;
    @Input() displayEntityType: boolean = true;
    @Input() customStyle = '';

    protected entityType: string = undefined;
    protected publicationTypes: Observable<string>[] = [];
    protected readonly isNotEmpty = isNotEmpty;

    constructor(
      private translateService: TranslateService,
      private vocabularyService: VocabularyTranslationService,
    ) { }

    ngOnInit(): void {
        if (isNotEmpty(this.object)) {
            (this.object instanceof Item)
              ? this.typeFromItem(this.object)
              : this.typeFromRenderedType(this.object);
        }
    }

    /**
     * Retrieve the types for an item.
     * @param item The item to extract the type for.
     */
    private typeFromItem(item: Item) {
        let entityType = item.entityType.toLowerCase();
        this.entityType = this.displayEntityType ? (entityType + '.listelement.badge'): undefined;
        this.object
          .allMetadataValues(CustomTypeBadgeComponent.TYPE_FIELD)
          .map((v: any) => this.publicationTypes.push(this.vocabularyService.translate(CustomTypeBadgeComponent.TYPE_FIELD, v)));
    }

    /**
     * Retrieve the literal string for a DSpace object.
     * @param object The object to extract the type for.
     */
    private typeFromRenderedType(object: DSpaceObject): void {
        const renderTypes = object.getRenderTypes();
        if (isNotEmpty(renderTypes.length)) {
            const renderType = renderTypes[0];
            if (renderType instanceof Function) {
                const resourceTypeValue = getResourceTypeValueFor(object.type);
                this.entityType = (hasValue(resourceTypeValue))
                    ? `${resourceTypeValue.toLowerCase()}.listelement.badge`
                    : `${renderType.name.toLowerCase()}.listelement.badge`;
            } else {
              if (typeof renderType === "string") {
                this.entityType = `${renderType.toLowerCase()}.listelement.badge`;
              }
            }
        }
        this.entityType = 'item.entity-type.unknown';
    }
}