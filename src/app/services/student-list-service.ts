import { Injectable, signal, WritableSignal } from '@angular/core';
import { StudentDto } from '../interface/student-dto';
import { Student } from '../interface/student';
import { find } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class StudentListService {

  newDate(year: number, month: number, day: number) {
    return new Date(year, month, day)
  }

  student1: Student = {
    id: 1,
    firstname: 'Sebastien',
    name: 'Pinta',
    program: 'DaMS',
    programYear: 4,
    price: 628,
    subscribed: this.newDate(2022, 8, 22),
    hidden: true
  }

  student2: Student = {
    id: 2,
    firstname: 'Leon',
    name: 'Marchand',
    program: 'DaMS',
    programYear: 4,
    price: 628,
    subscribed: this.newDate(2024, 8, 22),
    hidden: true
  }

  student3: Student = {
    id: 3,
    firstname: 'Thomas',
    name: 'Guyard',
    program: 'DaMS',
    programYear: 4,
    price: 628,
    subscribed: this.newDate(2026, 8, 22),
    hidden: true
  }

  private readonly _studentList: WritableSignal<Student[]> = signal<Student[]>([this.student1, this.student2, this.student3])
  readonly studentList = this._studentList.asReadonly();

  removeStudent(id: number) {
    this._studentList.set(this._studentList().filter((value) => value.id != id))
  }

  addStudent(student: StudentDto) {
    let id: number = 12345;
    if (this._studentList().length == 0) {
      const id = 1;
    }
    else {
      console.log(this._studentList())
      id = this._studentList().length + 1;
    }
    
    student.id = id;
    const newStudent: Student = {
      id: id,
      firstname: student.firstname,
      name: student.name,
      program: student.program,
      programYear: student.programYear,
      price: student.price,
      subscribed: student.subscribed,
      hidden: student.hidden
    }
    this._studentList().push(newStudent)
  }

  findById(id: number): Student | undefined {return this._studentList().find(s => s.id===id)} 

  editStudent(student: StudentDto, id: number) {
    var st = this.findById(id);
    if (st) {
      let st1 : Student = st!
      if (st1.firstname != student.firstname && student.firstname) {
        st.firstname = student.firstname
      }
      if (st1.name != student.name && student.name) {
        st.name = student.name
      }
      if (st1.price != student.price && student.price) {
        st.price = student.price
      }
      if (st1.program != student.program && student.program) {
        st.program = student.program
      }
      if (st1.programYear != student.programYear && student.programYear) {
        st.programYear = student.programYear
      }
      //if (st1.subscribed != student.subscribed && student.subscribed) {
        //st.subscribed = student.subscribed
      //}
    }
  }
  

}
