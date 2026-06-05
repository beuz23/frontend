import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-students',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './students.html',
  styleUrls: ['./students.css']
})
export class StudentsComponent
implements OnInit {

  students: any[] = [];

  search = '';

  ine = '';

  firstname = '';

  lastname = '';

  birthDate = '';

  formation = '';

  promo = '';

  startYear = '';

  endYear = '';

  diplomas = '';

  otherFormations = '';

  gender = '';

  phone = '';

  email = '';

  constructor(
    private studentService:
    StudentService
  ) {}

  ngOnInit(): void {

    this.loadStudents();

  }

  loadStudents(): void {

    this.studentService
      .getStudents()
      .subscribe({

        next: (
          data: any
        ) => {

          this.students = data;

        },

        error: (
          error
        ) => {

          console.error(
            error
          );

        }

      });

  }

  get filteredStudents() {

    return this.students.filter(
      (student: any) =>

        (student.firstname || '')
          .toLowerCase()
          .includes(
            this.search
              .toLowerCase()
          )

        ||

        (student.lastname || '')
          .toLowerCase()
          .includes(
            this.search
              .toLowerCase()
          )

        ||

        (student.ine || '')
          .toLowerCase()
          .includes(
            this.search
              .toLowerCase()
          )

        ||

        (student.email || '')
          .toLowerCase()
          .includes(
            this.search
              .toLowerCase()
          )

    );

  }

  addStudent(): void {

    const student = {

      ine:
        this.ine,

      firstname:
        this.firstname,

      lastname:
        this.lastname,

      birthDate:
        this.birthDate,

      formation:
        this.formation,

      promo:
        this.promo,

      startYear:
        this.startYear,

      endYear:
        this.endYear,

      diplomas:
        this.diplomas,

      otherFormations:
        this.otherFormations,

      gender:
        this.gender,

      phone:
        this.phone,

      email:
        this.email

    };

    this.studentService
      .addStudent(student)
      .subscribe({

        next: () => {

          this.resetForm();

          this.loadStudents();

        },

        error: (
          error
        ) => {

          console.error(
            error
          );

        }

      });

  }

  resetForm(): void {

    this.ine = '';

    this.firstname = '';

    this.lastname = '';

    this.birthDate = '';

    this.formation = '';

    this.promo = '';

    this.startYear = '';

    this.endYear = '';

    this.diplomas = '';

    this.otherFormations = '';

    this.gender = '';

    this.phone = '';

    this.email = '';

  }

  deleteStudent(
    id: number
  ): void {

    if (
      !confirm(
        'Supprimer cet étudiant ?'
      )
    ) {

      return;

    }

    this.studentService
      .deleteStudent(id)
      .subscribe({

        next: () => {

          this.loadStudents();

        },

        error: (
          error
        ) => {

          console.error(
            error
          );

        }

      });

  }

  exportExcel(): void {

    this.studentService
      .exportToExcel(
        this.filteredStudents
      );

  }

}