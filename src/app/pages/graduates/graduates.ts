import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  GraduateService
} from '../../services/graduate.service';

@Component({
  selector: 'app-graduates',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './graduates.html',
  styleUrls: ['./graduates.css']
})
export class GraduatesComponent
implements OnInit {

  graduates: any[] = [];

  studentName = '';

  graduationYear = '';

  employmentType = '';

  companyName = '';

  position = '';

  sector = '';

  employmentDate = '';

  status = '';

  constructor(
    private graduateService:
    GraduateService
  ) {}

  ngOnInit(): void {

    this.loadGraduates();

  }

  loadGraduates(): void {

    this.graduateService
      .getGraduates()
      .subscribe((data: any) => {

        this.graduates = data;

      });

  }

  addGraduate(): void {

    const graduate = {

      studentName:
        this.studentName,

      graduationYear:
        this.graduationYear,

      employmentType:
        this.employmentType,

      companyName:
        this.companyName,

      position:
        this.position,

      sector:
        this.sector,

      employmentDate:
        this.employmentDate,

      status:
        this.status

    };

    this.graduateService
      .addGraduate(graduate)
      .subscribe(() => {

        this.resetForm();

        this.loadGraduates();

      });

  }

  resetForm(): void {

    this.studentName = '';

    this.graduationYear = '';

    this.employmentType = '';

    this.companyName = '';

    this.position = '';

    this.sector = '';

    this.employmentDate = '';

    this.status = '';

  }

  deleteGraduate(
    id: number
  ): void {

    this.graduateService
      .deleteGraduate(id)
      .subscribe(() => {

        this.loadGraduates();

      });

  }

}