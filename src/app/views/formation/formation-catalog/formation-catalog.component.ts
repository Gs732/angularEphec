import { Component, inject } from '@angular/core';
import { FormationCardComponent } from '../formation-card/formation-card.component';
import { Formation } from '../../../model/Formation';
import { uuid } from '../../../shared/uuid';
import {
  ReactiveFormsModule,
  RequiredValidator,
  Validators,
} from '@angular/forms';
//import { FormationService } from '../formation.service';
import { FormControl, FormGroup } from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { MatInputModule, MatSuffix } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButton } from '@angular/material/button';
@Component({
  selector: 'app-formation-catalog',
  imports: [
    FormationCardComponent,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatSuffix,
    MatButton,
  ],
  templateUrl: './formation-catalog.component.html',
  styleUrls: ['./formation-catalog.component.css'],
})
export class FormationCatalogComponent {
  fromGroup = new FormGroup({
    Title: new FormControl<string>('', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(10),
    ]), //Validators.minLength(5) pour pas avoir de caractere a plus de 5 lettres

    location: new FormControl<string>('', [Validators.required]),
    description: new FormControl<string>('', [Validators.required]),
    date: new FormControl<Date>(new Date(), [Validators.required]),
    tags: new FormControl<string>('', []),
  });

  catalog: Formation[] = [];

  addFormation() {
    const formation: Formation = {
      id: uuid(),
      title: this.fromGroup.get('title')?.value!,
      description: this.fromGroup.get('description')?.value || '',
      location: this.fromGroup.get('location')?.value!,
      date: this.fromGroup.get('date')?.value!,
      tags: this.fromGroup.get('tags')?.value!.split('.') || [],
    };
    this.catalog.push(formation);
  }
  // formationService = inject(FormationService);
  //catalog = this.formationService.getCatalog();
}
