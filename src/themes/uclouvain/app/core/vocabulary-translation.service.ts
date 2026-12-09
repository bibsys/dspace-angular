import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';
import { getFirstCompletedRemoteData } from '../../../../app/core/shared/operators';
import { VocabularyService } from '../../../../app/core/submission/vocabularies/vocabulary.service';

@Injectable({ providedIn: 'root' })
export class VocabularyTranslationService {


  private readonly VOCABULARIES: Record<string, string> = {
    'dc.type': 'common_types',
    'dc.format': 'common_format',
  };

  constructor(
    private vocabularyService: VocabularyService
  ) {}


  /** Libellé traduit d'une valeur, ou la valeur brute si aucune traduction n'est trouvée. */
  translate(metadataField: string, value: string): Observable<string> {
    const vocabulary = this.VOCABULARIES[metadataField];
    if (!vocabulary || !value) {
      return of(value);
    }
    return this.vocabularyService.getPublicVocabularyEntryByValue(vocabulary, value).pipe(
      getFirstCompletedRemoteData(),
      map((rd) => rd.payload?.page?.[0]?.display ?? value),
    );
  }
}