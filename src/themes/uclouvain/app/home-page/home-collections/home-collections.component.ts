import {
  AsyncPipe,
  NgFor,
  NgIf,
} from '@angular/common';
import {
  Component,
  inject,
  OnInit,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import {
  Observable,
  of,
} from 'rxjs';
import { map } from 'rxjs/operators';

import { getCollectionPageRoute } from '../../../../../app/collection-page/collection-page-routing-paths';
import { DSONameService } from '../../../../../app/core/breadcrumbs/dso-name.service';
import { CollectionDataService } from '../../../../../app/core/data/collection-data.service';
import { PaginatedList } from '../../../../../app/core/data/paginated-list.model';
import { RemoteData } from '../../../../../app/core/data/remote-data';
import { Bitstream } from '../../../../../app/core/shared/bitstream.model';
import { Collection } from '../../../../../app/core/shared/collection.model';
import { getFirstCompletedRemoteData } from '../../../../../app/core/shared/operators';
import { followLink } from '../../../../../app/shared/utils/follow-link-config.model';

/**
 * A collection as displayed in a tile of the home page
 */
interface CollectionTile {
  id: string;
  name: string;
  route: string;
  description: string;
  logoUrl$: Observable<string | null>;
}

/**
 * Lists the existing collections on the home page, as a grid of tiles
 * (collection logo as illustration, collection name over it, description shown on hover).
 */
@Component({
  selector: 'ds-home-collections',
  templateUrl: './home-collections.component.html',
  styleUrls: ['./home-collections.component.scss'],
  standalone: true,
  imports: [
    AsyncPipe,
    NgFor,
    NgIf,
    RouterLink,
    TranslateModule,
  ],
})
export class HomeCollectionsComponent implements OnInit {

  private collectionDataService = inject(CollectionDataService);
  private dsoNameService = inject(DSONameService);

  /**
   * The collections to display, sorted by name
   */
  tiles$: Observable<CollectionTile[]>;

  ngOnInit(): void {
    this.tiles$ = this.collectionDataService.findAll({ elementsPerPage: 100 }, true, true, followLink('logo')).pipe(
      getFirstCompletedRemoteData(),
      map((collectionsRD: RemoteData<PaginatedList<Collection>>) => collectionsRD.hasSucceeded ? [...collectionsRD.payload.page] : []),
      map((collections: Collection[]) => collections
        .map((collection: Collection) => ({
          id: collection.id,
          name: this.dsoNameService.getName(collection),
          route: getCollectionPageRoute(collection.id),
          description: this.getDescription(collection),
          logoUrl$: this.getLogoUrl(collection),
        }))
        .sort((a: CollectionTile, b: CollectionTile) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' })),
      ),
    );
  }

  /**
   * URL of the collection logo, or null if the collection has no logo
   */
  private getLogoUrl(collection: Collection): Observable<string | null> {
    if (!collection.logo) {
      return of(null);
    }
    return collection.logo.pipe(
      getFirstCompletedRemoteData(),
      map((logoRD: RemoteData<Bitstream>) => logoRD.hasSucceeded && logoRD.payload ? logoRD.payload._links.content.href : null),
    );
  }

  /**
   * Description of the collection shown on its tile: use its short description (plain text).
   */
  private getDescription(collection: Collection): string {
    return collection.shortDescription?.trim() ?? '';
  }

  trackById(index: number, tile: CollectionTile): string {
    return tile.id;
  }
}
