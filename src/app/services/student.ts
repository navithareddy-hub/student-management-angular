import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private students: Student[] = [];

  private nextId = 1;

  // Get all students
  getStudents(): Student[] {
    return [...this.students];
  }

  // Add a new student
  addStudent(student: Omit<Student, 'id'>): void {
    const newStudent: Student = {
      ...student,
      id: this.nextId++
    };

    this.students.push(newStudent);
  }

  // Update student
  updateStudent(updatedStudent: Student): void {
    const index = this.students.findIndex(
      student => student.id === updatedStudent.id
    );

    if (index !== -1) {
      this.students[index] = { ...updatedStudent };
    }
  }

  // Delete student
  deleteStudent(id: number): void {
    this.students = this.students.filter(
      student => student.id !== id
    );
  }

  // Search students
  searchStudents(searchText: string): Student[] {
    const text = searchText.toLowerCase().trim();

    return this.students.filter(student =>
      student.fullName.toLowerCase().includes(text) ||
      student.email.toLowerCase().includes(text) ||
      student.course.toLowerCase().includes(text)
    );
  }
}
