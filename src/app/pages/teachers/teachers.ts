import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import {
  TeacherService
} from '../../services/teacher.service';

@Component({
  selector: 'app-teachers',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './teachers.html',
  styleUrls: ['./teachers.css']
})
export class TeachersComponent
implements OnInit {

  teachers: any[] = [];

  firstname = '';

  lastname = '';

  email = '';

  phone = '';

  specialite = '';

  typeFormateur = '';

  constructor(
    private teacherService:
    TeacherService
  ) {}

  ngOnInit(): void {

    this.loadTeachers();

  }

  loadTeachers(): void {

    this.teacherService
      .getTeachers()
      .subscribe((data: any) => {

        this.teachers = data;

      });

  }

  addTeacher(): void {

    const teacher = {

      firstname:
        this.firstname,

      lastname:
        this.lastname,

      email:
        this.email,

      phone:
        this.phone,

      specialite:
        this.specialite,

      typeFormateur:
        this.typeFormateur

    };

    this.teacherService
      .addTeacher(
        teacher
      )
      .subscribe(() => {

        this.resetForm();

        this.loadTeachers();

      });

  }

  resetForm(): void {

    this.firstname = '';

    this.lastname = '';

    this.email = '';

    this.phone = '';

    this.specialite = '';

    this.typeFormateur = '';

  }

  deleteTeacher(
    id: number
  ): void {

    this.teacherService
      .deleteTeacher(id)
      .subscribe(() => {

        this.loadTeachers();

      });

  }

}