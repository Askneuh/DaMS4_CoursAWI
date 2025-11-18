import { Component, input, output, signal, effect } from '@angular/core';
import { CurrencyPipe, DatePipe, UpperCasePipe } from '@angular/common';
import {MatCardModule} from '@angular/material/card';
import { MatDivider } from '@angular/material/divider';
import { MatChipSet, MatChip } from '@angular/material/chips';
import { StudentDto } from '../../interface/student-dto';
import { CardForm } from '../card-form/card-form';
import { Student } from '../../interface/student';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-student-card',
  imports: [DatePipe, CurrencyPipe, MatCardModule, MatDivider, MatChipSet, MatChip, CardForm, RouterLink],
  templateUrl: './student-card.html',
  styleUrl: './student-card.css'
})
export class StudentCard {

  student = input<Student>()
  onDelete = output<number>()
  visible = signal(false)
  

  remove(id: number) {
    this.onDelete.emit(id)
  }

  toggleDisplayUpdateForm() {
    this.visible.set(true)
  }

  hideForm() {
    this.visible.set(false)
  }

}




