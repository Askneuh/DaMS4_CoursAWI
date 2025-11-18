import { Component, inject, output } from '@angular/core';
import { StudentDto} from '../../interface/student-dto';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatOption, MatSelect } from '@angular/material/select';
import { LoggingService } from '../../services/logging-service';
import { StudentListService } from '../../services/student-list-service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { useStudentListStore } from '../../store/student.store';


@Component({
  selector: 'app-formulaire',
  imports: [MatFormField, MatLabel, ReactiveFormsModule, MatInputModule],
  templateUrl: './formulaire.html',
  styleUrl: './formulaire.css'
})
export class Formulaire {
  student = output<StudentDto>()
  readonly svc = inject(LoggingService);
  readonly svc2 = inject(StudentListService)
  store = inject(useStudentListStore)

  readonly formulaire = new FormGroup({
    name: new FormControl<string>('', Validators.required),
    firstname: new FormControl<string>('', Validators.required),
    programYear: new FormControl<number>(1, Validators.required),
    price: new FormControl<number>(618, Validators.required),
    subscribed: new FormControl<Date>(new Date(), Validators.required),
    program: new FormControl<string>('', Validators.required)
  })

  displaySubmit = this.formulaire.valid

  addStudent(event: Event): void {
    event.preventDefault() //Empeche le reload de la page
    const form = event.target as HTMLFormElement
    const formData = new FormData(form)
    //console.log(`${JSON.stringify(formData.get('Nom'))}`)
    if (this.formulaire.invalid) {
      console.log("Form invalide")
    }
    else {
      const date = this.formulaire.get(['subscribed'])?.value
      const newDate = new Date(date)
      const student: StudentDto = {
        name: this.formulaire.get(['name'])?.value,
        firstname: this.formulaire.get(['firstname'])?.value,
        programYear: this.formulaire.get(['programYear'])?.value,
        price: this.formulaire.get(['price'])?.value,
        subscribed: newDate,
        program: this.formulaire.get(['program'])?.value,
        hidden:false

      }
      console.log(student)
      this.svc.log('Student added', 'StudentList')
      this.svc.log('Promote clicked', 'StudentList')
      this.svc2.addStudent(student) //devrait juste retourner la valeur
      //this.store.addStudent(student)
    }
    
  }
  

}
