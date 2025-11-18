import { Component, input, WritableSignal, signal, effect, inject } from '@angular/core';
import { StudentCard } from '../student-card/student-card';
import { FormsModule} from '@angular/forms'
import { StudentDto } from '../../interface/student-dto';
import { Formulaire } from '../formulaire/formulaire';
import { StudentListService } from '../../services/student-list-service';
import { L } from '@angular/cdk/keycodes';
import { LogViewer } from '../log-viewer/log-viewer';
import { RouterLink } from '@angular/router';
import { useStudentListStore } from '../../store/student.store';


  @Component({
  selector: 'app-student-list',
  imports: [StudentCard, Formulaire, LogViewer, RouterLink],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {
  store = inject(useStudentListStore)
  students = this.store.students
  readonly svc = inject(StudentListService)
  formIsShowed: boolean = false;
  nbStudent = effect(() => {
    console.log('Nombre d\'etudiants et etudiantes : ', this.svc.studentList().length)
    console.log('Last removed :', this.lastRemoved()?.firstname)
  })
  lastRemoved = signal<StudentDto|null>(null)

  toggleDisplay() {
    this.formIsShowed = !this.formIsShowed;
  }

  removeStudent(id: number) {
    const lastRemTemp = this.svc.findById(id);
    if (lastRemTemp) {
      const l: StudentDto = lastRemTemp
      this.lastRemoved.set(l);
    }
    this.svc.removeStudent(id);
    this.store.removeStudent(id)
  }
}





