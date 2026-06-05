import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { GradeService }
from '../../services/grade.service';

@Component({
  selector: 'app-grades',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './grades.html',
  styleUrls: ['./grades.css']
})
export class GradesComponent
implements OnInit {

  grades: any[] = [];

  studentName = '';
  subjectName = '';
  grade = 0;

  constructor(
    private gradeService:
    GradeService
  ) {}

  ngOnInit(): void {

    this.loadGrades();

  }

  loadGrades(): void {

    this.gradeService
      .getGrades()
      .subscribe((data: any) => {

        this.grades = data;

      });

  }

  addGrade(): void {

    const gradeData = {

      studentName:
        this.studentName,

      subjectName:
        this.subjectName,

      grade:
        this.grade

    };

    this.gradeService
      .addGrade(gradeData)
      .subscribe(() => {

        this.studentName = '';
        this.subjectName = '';
        this.grade = 0;

        this.loadGrades();

      });

  }

  deleteGrade(
    id: number
  ): void {

    this.gradeService
      .deleteGrade(id)
      .subscribe(() => {

        this.loadGrades();

      });

  }

}