import { Component, signal, effect } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HelloStudent } from './components/hello-student/hello-student';
import { StudentCard } from './components/student-card/student-card';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { StudentList } from './components/student-list/student-list';
import { StudentDto } from './interface/student-dto';
import { Counter } from "./components/counter/counter";
import { LogViewer } from "./components/log-viewer/log-viewer";
import { RouterLink, RouterLinkActive } from '@angular/router';



@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HelloStudent, StudentCard, MatSlideToggleModule, StudentList, Counter, LogViewer, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-app');
  
}
