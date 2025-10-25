import { Component, signal, ViewEncapsulation } from '@angular/core';
import { NgForm } from '@angular/forms';
import { StudentService } from './student';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css'],
  encapsulation: ViewEncapsulation.None
})
export class App {
  protected readonly title = signal('studentservice');

  // List of all students
  studentDetails: any[] = [];

  // Object for register/update with index signature for dynamic binding
  studentToUpdate: {
    id: any;
    name: string;
    course: string;
    qualification: string;
    year: any;
    hallTicketNo: string;
    college: string;
    [key: string]: any; // <-- fix for TS7053 error
  } = {
    id: null,
    name: '',
    course: '',
    qualification: '',
    year: null,
    hallTicketNo: '',
    college: ''
  };

  constructor(private studentService: StudentService) {
    this.getStudentDetails();
  }

  // Register a new student
  createStudent(registerForm: NgForm) {
    this.studentService.createStudent(registerForm.value).subscribe(
      (resp) => {
        console.log(resp);
        registerForm.reset();
        this.getStudentDetails();
      },
      (err) => console.error(err)
    );
  }

  // Get all students
  getStudentDetails() {
    this.studentService.getStudents().subscribe(
      (resp: any) => {
        this.studentDetails = resp;
      },
      (err) => console.error(err)
    );
  }

  // Delete a student
  deleteStudent(student: any) {
    this.studentService.deleteStudent(student.id).subscribe(
      () => this.getStudentDetails(),
      (err) => console.error(err)
    );
  }

  // Prepare student for update
  editStudent(student: any) {
    this.studentToUpdate = { ...student };
  }

  // Update student
  updateStudent() {
    this.studentService.updateStudent(this.studentToUpdate.id, this.studentToUpdate).subscribe(
      () => this.getStudentDetails(),
      (err) => console.error(err)
    );
  }
}
