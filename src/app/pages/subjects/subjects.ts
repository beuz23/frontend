import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { SubjectService }
from '../../services/subject.service';

@Component({
  selector: 'app-subjects',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './subjects.html',
  styleUrls: ['./subjects.css']
})
export class SubjectsComponent
implements OnInit {

  subjects: any[] = [];

  code = '';
  name = '';
  credits = 0;

  constructor(
    private subjectService:
    SubjectService
  ) {}

  ngOnInit(): void {

    this.loadSubjects();

  }

  loadSubjects(): void {

    this.subjectService
      .getSubjects()
      .subscribe((data: any) => {

        this.subjects = data;

      });

  }

  addSubject(): void {

    const subject = {

      code: this.code,
      name: this.name,
      credits: this.credits

    };

    this.subjectService
      .addSubject(subject)
      .subscribe(() => {

        this.code = '';
        this.name = '';
        this.credits = 0;

        this.loadSubjects();

      });

  }

  deleteSubject(
    id: number
  ): void {

    this.subjectService
      .deleteSubject(id)
      .subscribe(() => {

        this.loadSubjects();

      });

  }

}