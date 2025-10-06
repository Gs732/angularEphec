import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
  MatDatepicker,
  MatDatepickerInput,
  MatDatepickerToggle,
} from '@angular/material/datepicker';
import { MatInput, MatLabel, MatSuffix } from '@angular/material/input';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Formation } from '../../../model/Formation';
import { uuid } from '../../../shared/uuid';
import { MatError, MatFormField, MatHint } from '@angular/material/form-field';
import { FormationService } from '../formation.service';

@Component({
  selector: 'app-formation-creation',
  imports: [
    MatButton,
    MatDatepicker,
    MatDatepickerInput,
    MatDatepickerToggle,
    MatError,
    MatFormField,
    MatHint,
    MatInput,
    MatLabel,
    MatSuffix,
    ReactiveFormsModule,
  ],
  templateUrl: './formation-creation.component.html',
  styleUrl: './formation-creation.component.css',
})
export class FormationCreationComponent {}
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
    this.fromGroup.reset();
  }

  private extracTags() {
    let tagsAsString = this.fromGroup.get('tags')?.value!;
    this.fromGroup.reset();
  }

  isTitleLengthValide() {
    this.fromGroup.get('title');
  }
  // formationService = inject(FormationService);
  //catalog = this.formationService.getCatalog();
}
