import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { AppRoutingModule } from './app.routes';
import { App } from './app';
import { StudentsComponent } from './students/students';
import { StudentFormComponent } from './student-form/student-form';

@NgModule({
  declarations: [App, StudentsComponent, StudentFormComponent],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule, ReactiveFormsModule, FormsModule],
  providers: [],
  bootstrap: [App],
})
export class AppModule {}
