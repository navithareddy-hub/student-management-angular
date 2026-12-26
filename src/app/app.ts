import { Component, ViewChild } from '@angular/core';
import { Dashboard } from './components/dashboard/dashboard';
import { StudentForm } from './components/student-form/student-form';
import { StudentList } from './components/student-list/student-list';
import { Student } from './models/student';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Dashboard, StudentForm, StudentList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
selectedStudent: Student | null = null;
  @ViewChild(StudentList) studentList?: StudentList;
  @ViewChild(Dashboard) dashboard?: Dashboard;

  activePage: 'dashboard' | 'add' | 'students' = 'dashboard';

  showPage(page: 'dashboard' | 'add' | 'students'): void {
    this.activePage = page;
  }

  refreshStudents(): void {
    this.studentList?.loadStudents();
    this.dashboard?.refreshDashboard();
  }

  studentAdded(): void {
  this.activePage = 'students';
  this.dashboard?.refreshDashboard();
}
editStudent(student: Student): void {
  this.selectedStudent = { ...student };
  this.activePage = 'add';
}
}