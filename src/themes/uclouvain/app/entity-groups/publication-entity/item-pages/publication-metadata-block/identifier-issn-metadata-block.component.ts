import { NgIf } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Context } from '../../../../../../../app/core/shared/context.model';
import { ViewMode } from '../../../../../../../app/core/shared/view-mode.model';
import { isNotEmpty } from '../../../../../../../app/shared/empty.util';
import { listableMetadataBlockComponent } from '../listable-metadata-block.decorator';
import { AbstractMetadataBlockComponent } from './abstract-metadata-block.component';


@listableMetadataBlockComponent('*', ViewMode.StandalonePage, Context.Any, '*', 21)
@Component({
  template: `
      <ng-container *ngIf="isNotEmpty(identifier)">
          <dt>ISSN</dt>
          <dd>{{ identifier }}</dd>
      </ng-container>`,
  standalone: true,
  imports: [NgIf]
})
export class IdentifierISSNMetadataBlockComponent extends AbstractMetadataBlockComponent implements OnInit {

  protected identifier: string;
  protected readonly isNotEmpty = isNotEmpty;

  ngOnInit() {
    this.identifier = this.item.firstMetadataValue("dc.identifier.issn");
  }

}
