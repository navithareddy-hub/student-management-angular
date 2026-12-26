import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {
  searchStudent(): void {
  this.loadStudents();
}

  students: Student[] = [];
  searchText: string = '';

  constructor(
  private studentService: StudentService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit(): void {
    this.loadStudents();
  }

  loadStudents(): void {
  this.students = this.studentService.searchStudents(this.searchText);

  console.log('Students in list:', this.students);

  this.cdr.detectChanges();
}
  editStudent(student: Student): void {
    console.log('Edit Student:', student);
  }

  deleteStudent(id: number): void {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(id);
      this.loadStudents();
    }
  }
}
