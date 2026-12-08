import { Component, Input } from '@angular/core';
import { Observable } from 'rxjs';
import { Item } from '../../../../../../../app/core/shared/item.model';
import { VocabularyService } from '../../../../../../../app/core/submission/vocabularies/vocabulary.service';
import { VocabularyTranslationService } from '../../../../core/vocabulary-translation.service';

@Component({
  template: '',
  standalone: true,
})
export abstract class AbstractMetadataBlockComponent {
  @Input() item!: Item;

  constructor(
    protected vocabularyService: VocabularyTranslationService,
  ) { }

  protected vocabularyTranslate(term: string): Observable<string> {
    const mdField = this.getMetadataField();
    if (mdField === undefined || mdField === null) {
      throw new Error('Subclasses must implement this method before to use `vocabularyTranslate`');
    }
    return this.vocabularyService.translate(this.getMetadataField(), term);
  }
  protected getMetadataField(): string {
    return undefined;
  }
}