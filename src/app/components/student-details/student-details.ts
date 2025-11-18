import { Component, inject} from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { StudentListService } from '../../services/student-list-service';
@Component({
  selector: 'app-student-details',
  imports: [],
  templateUrl: './student-details.html',
  styleUrl: './student-details.css'
})
export class StudentDetails {
  route = inject(ActivatedRoute)
  id = Number(this.route.snapshot.paramMap.get('id'))
  svc = inject(StudentListService)
  student = this.svc.findById(this.id)
}
