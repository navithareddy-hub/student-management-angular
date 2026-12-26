import {
  Component,
  OnInit,
  ChangeDetectorRef
} from '@angular/core';

import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {

  totalStudents = 0;
  totalCourses = 0;
  recentStudents: Student[] = [];

  constructor(
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.refreshDashboard();
  }

  refreshDashboard(): void {

    const students = this.studentService.getStudents();

    this.totalStudents = students.length;

    this.totalCourses = new Set(
      students.map(student => student.course)
    ).size;

    this.recentStudents = students.slice(-5).reverse();

    this.cdr.detectChanges();
  }
}