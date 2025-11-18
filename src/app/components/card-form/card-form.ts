import { Component, output, input, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput, MatInputModule } from '@angular/material/input';
import { Student } from '../../class/student';
import { StudentListService } from '../../services/student-list-service';
import { StudentDto } from '../../interface/student-dto';

@Component({
  selector: 'app-card-form',
  imports: [MatFormField, MatLabel, MatInputModule, ReactiveFormsModule],
  templateUrl: './card-form.html',
  styleUrl: './card-form.css'
})
export class CardForm {
  student = input<Student>()
  readonly svc = inject(StudentListService)
  getForm() {
    if (this.student()) {
      let st: Student = this.student()!
      let formulaire = new FormGroup({
      name: new FormControl<string>(st.name, Validators.required),
      firstname: new FormControl<string>(st.firstname, Validators.required),
      programYear: new FormControl<number>(st.programYear, Validators.required),
      price: new FormControl<number>(st.price, Validators.required),
      subscribed: new FormControl<Date>(st.subscribed, Validators.required),
      program: new FormControl<string>(st.program, Validators.required)
      })
      console.log("hihihihi")
      return formulaire
    }
    return new FormGroup({
      name: new FormControl<string>('', Validators.required),
      firstname: new FormControl<string>('', Validators.required),
      programYear: new FormControl<number>(1, Validators.required),
      price: new FormControl<number>(618, Validators.required),
      subscribed: new FormControl<Date>(new Date(), Validators.required),
      program: new FormControl<string>('', Validators.required)
    })
  }
  readonly formulaire = this.getForm()

  editStudent(event: Event) {
    event.preventDefault() //Empeche le reload de la page
    const form = event.target as HTMLFormElement
    const formData = new FormData(form)
    //console.log(`${JSON.stringify(formData.get('Nom'))}`)
    
    const date = this.formulaire.get(['subscribed'])?.value
    const newDate = new Date(date)
    const studentTemp: StudentDto = {
      name: this.formulaire.get(['name'])?.value,
      firstname: this.formulaire.get(['firstname'])?.value,
      programYear: this.formulaire.get(['programYear'])?.value,
      price: this.formulaire.get(['price'])?.value,
      subscribed: newDate,
      program: this.formulaire.get(['program'])?.value,
      hidden:false
    }
    if (this.student()) {
      let st = this.student()!
      studentTemp.id = st.id
      this.svc.editStudent(studentTemp, st.id)
    }
      
    
  }
}
