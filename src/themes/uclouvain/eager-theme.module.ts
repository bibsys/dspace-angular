import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RootModule } from '../../app/root.module';
import { HeaderComponent } from './app/header/header.component';
import { HomeNewsComponent } from './app/home-page/home-news/home-news.component';
import { NavbarComponent } from './app/navbar/navbar.component';
import { FooterComponent } from './app/footer/footer.component';
import { AuthorInlineLabeledGroupContentComponent } from './app/shared/form/builder/models/authors/authors-inline-labeled-group-content.component';
import {LangSwitchComponent} from "./app/shared/lang-switch/lang-switch.component";
import {
  DocumentTypeMetadataBlockComponent
} from "./app/entity-groups/publication-entity/item-pages/publication-metadata-block/document-type-metadata-block.component";
import {
  IdentifierHandleMetadataBlockComponent
} from "./app/entity-groups/publication-entity/item-pages/publication-metadata-block/idenfifier-handle-metadatablock.component";
import {
  IdentifierISBNMetadataBlockComponent
} from "./app/entity-groups/publication-entity/item-pages/publication-metadata-block/identifier-isbn-metadata-block.component";
import {
  IdentifierISSNMetadataBlockComponent
} from "./app/entity-groups/publication-entity/item-pages/publication-metadata-block/identifier-issn-metadata-block.component";
import {
  IdentifierOtherMetadataBlockComponent
} from "./app/entity-groups/publication-entity/item-pages/publication-metadata-block/identifier-other-metadata-block.component";
import {
  IdentifierISMNMetadataBlockComponent
} from "./app/entity-groups/publication-entity/item-pages/publication-metadata-block/identifier-ismn-metadata-block.component";
import {
  KeywordsMetadataBlockComponent
} from "./app/entity-groups/publication-entity/item-pages/publication-metadata-block/keywords-metadata-block.component";
import {
  LanguageStatusMetadataBlockComponent
} from "./app/entity-groups/publication-entity/item-pages/publication-metadata-block/language-metadata-block.component";
import {
  YearMetadataBlockComponent
} from "./app/entity-groups/publication-entity/item-pages/publication-metadata-block/year-metadata-block.component";
import {
  FormatMetadataBlockComponent
} from "./app/entity-groups/publication-entity/item-pages/publication-metadata-block/format-metadata-block.component";
import {
  PublisherMetadataBlockComponent
} from "./app/entity-groups/publication-entity/item-pages/publication-metadata-block/publisher-metadata-block.component";
import {
  TypicalAgeRangeMetadataBlockComponent
} from "./app/entity-groups/publication-entity/item-pages/publication-metadata-block/typical-age-range-metadata-block.component";
import {
  DsDynamicAdditionalLinksComponent
} from "./app/shared/form/builder/models/additional-links/dynamic-additional-links.component";

/**
 * Add components that use a custom decorator to ENTRY_COMPONENTS as well as DECLARATIONS.
 * This will ensure that decorator gets picked up when the app loads
 */
const ENTRY_COMPONENTS = [];

const METADATA_BLOCK_COMPONENTS = [
  DocumentTypeMetadataBlockComponent,
  IdentifierHandleMetadataBlockComponent,
  IdentifierISBNMetadataBlockComponent,
  IdentifierISSNMetadataBlockComponent,
  IdentifierOtherMetadataBlockComponent,
  IdentifierISMNMetadataBlockComponent,
  KeywordsMetadataBlockComponent,
  LanguageStatusMetadataBlockComponent,
  YearMetadataBlockComponent,
  FormatMetadataBlockComponent,
  PublisherMetadataBlockComponent,
  TypicalAgeRangeMetadataBlockComponent,
]

const DECLARATIONS = [
  ...ENTRY_COMPONENTS,
  FooterComponent,
  HomeNewsComponent,
  HeaderComponent,
  LangSwitchComponent,
  NavbarComponent,
  DsDynamicAdditionalLinksComponent,
  AuthorInlineLabeledGroupContentComponent,
  ...METADATA_BLOCK_COMPONENTS,
];

@NgModule({
  imports: [
    CommonModule,
    RootModule,
    ...DECLARATIONS,
  ],
  providers: [
    ...ENTRY_COMPONENTS.map((component) => ({ provide: component })),
  ],
})
/**
 * This module is included in the main bundle that gets downloaded at first page load. So it should
 * contain only the themed components that have to be available immediately for the first page load,
 * and the minimal set of imports required to make them work. Anything you can cut from it will make
 * the initial page load faster, but may cause the page to flicker as components that were already
 * rendered server side need to be lazy-loaded again client side
 *
 * Themed EntryComponents should also be added here
 */
export class EagerThemeModule {
}
