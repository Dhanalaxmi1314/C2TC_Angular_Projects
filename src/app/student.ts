import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private http = inject(HttpClient); // standalone inject
  private API = 'http://localhost:8080/students';

  // Register a new student
  createStudent(studentData: any): Observable<any> {
    return this.http.post(this.API, studentData);
  }

  // Get all students
  getStudents(): Observable<any> {
    return this.http.get(this.API);
  }

  // Get single student by ID
  getStudentById(studentId: number): Observable<any> {
    return this.http.get(`${this.API}/${studentId}`);
  }

  // Update student by ID
  updateStudent(studentId: number, studentData: any): Observable<any> {
    return this.http.put(`${this.API}/${studentId}`, studentData);
  }

  // Delete student by ID
  deleteStudent(studentId: number): Observable<any> {
    return this.http.delete(`${this.API}/${studentId}`);
  }
}
