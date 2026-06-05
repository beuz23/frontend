import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import {
  InternshipService
} from '../../services/internship.service';

@Component({
  selector: 'app-internships',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './internships.html',
  styleUrls: ['./internships.css']
})
export class InternshipsComponent
implements OnInit {

  internships: any[] = [];

  studentName = '';

  partnerName = '';

  tutorName = '';

  startDate = '';

  endDate = '';

  status = '';

  contactPhone = '';

  contactEmail = '';

  internshipReport = '';

  insertionType = '';

  employerName = '';

  constructor(
    private internshipService:
    InternshipService
  ) {}

  ngOnInit(): void {

    this.loadInternships();

  }

  loadInternships(): void {

    this.internshipService
      .getInternships()
      .subscribe((data: any) => {

        this.internships = data;

      });

  }

  addInternship(): void {

    const internship = {

      studentName:
        this.studentName,

      partnerName:
        this.partnerName,

      tutorName:
        this.tutorName,

      startDate:
        this.startDate,

      endDate:
        this.endDate,

      status:
        this.status,

      contactPhone:
        this.contactPhone,

      contactEmail:
        this.contactEmail,

      internshipReport:
        this.internshipReport,

      insertionType:
        this.insertionType,

      employerName:
        this.employerName

    };

    this.internshipService
      .addInternship(
        internship
      )
      .subscribe(() => {

        this.resetForm();

        this.loadInternships();

      });

  }

  resetForm(): void {

    this.studentName = '';

    this.partnerName = '';

    this.tutorName = '';

    this.startDate = '';

    this.endDate = '';

    this.status = '';

    this.contactPhone = '';

    this.contactEmail = '';

    this.internshipReport = '';

    this.insertionType = '';

    this.employerName = '';

  }

  deleteInternship(
    id: number
  ): void {

    this.internshipService
      .deleteInternship(id)
      .subscribe(() => {

        this.loadInternships();

      });

  }

}