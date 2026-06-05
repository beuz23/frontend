import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import {
  MeetingService
} from '../../services/meeting.service';

@Component({
  selector: 'app-meetings',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './meetings.html',
  styleUrls: ['./meetings.css']
})
export class MeetingsComponent
implements OnInit {

  meetings: any[] = [];

  titre = '';

  typeReunion = '';

  dateReunion = '';

  heureReunion = '';

  lieu = '';

  description = '';

  constructor(
    private meetingService:
    MeetingService
  ) {}

  ngOnInit(): void {

    this.loadMeetings();

  }

  loadMeetings(): void {

    this.meetingService
      .getMeetings()
      .subscribe((data: any) => {

        this.meetings = data;

      });

  }

  addMeeting(): void {

    const meeting = {

      titre:
        this.titre,

      typeReunion:
        this.typeReunion,

      dateReunion:
        this.dateReunion,

      heureReunion:
        this.heureReunion,

      lieu:
        this.lieu,

      description:
        this.description

    };

    this.meetingService
      .addMeeting(meeting)
      .subscribe(() => {

        this.resetForm();

        this.loadMeetings();

      });

  }

  resetForm(): void {

    this.titre = '';

    this.typeReunion = '';

    this.dateReunion = '';

    this.heureReunion = '';

    this.lieu = '';

    this.description = '';

  }

  deleteMeeting(
    id: number
  ): void {

    this.meetingService
      .deleteMeeting(id)
      .subscribe(() => {

        this.loadMeetings();

      });

  }

}