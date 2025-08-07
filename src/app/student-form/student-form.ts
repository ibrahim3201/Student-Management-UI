import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { StudentService } from '../student.service';
import { Student } from '../models/student';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-student-form',
  standalone: false,
  templateUrl: './student-form.html',
  styleUrls: ['./student-form.css'],
})
export class StudentFormComponent implements OnInit {
  form: FormGroup;
  isEdit = false;
  id?: number;

  message: string = '';
  errorMessage: string = '';

  serverErrors: { [key: string]: string[] } = {};
  constructor(
    private fb: FormBuilder,
    private service: StudentService,
    private route: ActivatedRoute,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      dateOfBirth: ['', Validators.required],
      grade: ['', Validators.required],
    });
  }

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    if (this.id) {
      this.isEdit = true;
      this.service.getById(this.id).subscribe((student) => {
        student.dateOfBirth = student.dateOfBirth.split('T')[0];
        this.form.patchValue(student);
      });
    }
  }

  submit() {
  const student: Student = this.form.value;

  const dob = new Date(student.dateOfBirth);
  const yyyy = dob.getFullYear();
  const mm = String(dob.getMonth() + 1).padStart(2, '0');
  const dd = String(dob.getDate()).padStart(2, '0');
  student.dateOfBirth = `${yyyy}-${mm}-${dd}`;

  this.message = '';
  this.errorMessage = '';
  this.serverErrors = {};

  if (this.isEdit) {
    student.id = this.id!;
    this.service.update(this.id!, student).subscribe({
      next: () => {
        this.message = 'Student updated successfully!';
        setTimeout(() => this.router.navigate(['/']), 1500);
      },
      error: (err) => {
        if (err.status === 400 && err.error) {
          this.serverErrors = err.error;
        } else {
          this.errorMessage = 'Failed to update student.';
        }
      },
    });
  } else {
    this.service.create(student).subscribe({
      next: () => {
        this.message = 'Student added successfully!';
        this.form.reset();
      },
      error: (err) => {
        if (err.status === 400 && err.error) {
          this.serverErrors = err.error;
        } else {
          this.errorMessage = 'Failed to add student.';
        }
      },
    });
  }
}

}
