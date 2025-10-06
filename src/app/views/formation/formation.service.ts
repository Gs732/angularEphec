import { Injectable } from '@angular/core';
import { Formation } from '../../model/Formation';
import { uuid } from '../../shared/uuid';

@Injectable({
  providedIn: 'root',
})
export class FormationService {
  private readonly catalog: Formation[] = [];

  constructor() {}

  getCatalog() {
    return this.catalog;
  }

  addFormation(formation: Formation) {
    this.catalog.push(formation);
  }
}
