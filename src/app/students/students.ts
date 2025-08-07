import { Component, OnInit } from '@angular/core';
import { Student } from '../models/student';
import { StudentService } from '../student.service';

@Component({
  standalone: false,
  selector: 'app-students',
  templateUrl: './students.html',
  styleUrls: ['./students.css'],
})
export class StudentsComponent implements OnInit {
  students: Student[] = [];
  searchName: string = '';

  constructor(private studentService: StudentService) {}

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.studentService.getAll(this.searchName).subscribe((data) => {
      this.students = data;
    });
  }

  deleteStudent(id: number) {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.delete(id).subscribe(() => {
        this.loadStudents();
      });
    }
  }

  onSearch() {
    this.loadStudents();
  }
}
