import {
  Component,
  EventEmitter,
  Output,
  Input,
  OnChanges,
  SimpleChanges
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Student } from '../../models/student';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm implements OnChanges {
@Input() selectedStudent: Student | null = null;

isEditMode = false;
  @Output() studentSaved = new EventEmitter<void>();

  student: Omit<Student, 'id'> = {
    fullName: '',
    email: '',
    course: '',
    age: 16
  };

  message = '';

  constructor(private studentService: StudentService) {}

  saveStudent(): void {
    this.studentService.addStudent(this.student);

    this.message = 'Student added successfully!';

    this.student = {
      fullName: '',
      email: '',
      course: '',
      age: 16
    };

    this.studentSaved.emit();
  }
  ngOnChanges(changes: SimpleChanges): void {
  if (changes['selectedStudent']) {
    if (this.selectedStudent) {
      this.student = {
        fullName: this.selectedStudent.fullName,
        email: this.selectedStudent.email,
        course: this.selectedStudent.course,
        age: this.selectedStudent.age
      };

      this.isEditMode = true;
    } else {
      this.isEditMode = false;
    }
  }
}
}