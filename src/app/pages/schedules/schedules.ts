import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { ScheduleService }
from '../../services/schedule.service';

@Component({
  selector: 'app-schedules',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './schedules.html',
  styleUrls: ['./schedules.css']
})
export class SchedulesComponent
implements OnInit {

  schedules: any[] = [];

  formation = '';
  subject = '';
  teacher = '';
  dateCours = '';
  startTime = '';
  endTime = '';
  room = '';

  constructor(
    private scheduleService:
    ScheduleService
  ) {}

  ngOnInit(): void {

    this.loadSchedules();

  }

  loadSchedules(): void {

    this.scheduleService
      .getSchedules()
      .subscribe((data: any) => {

        this.schedules = data;

      });

  }

  addSchedule(): void {

    const schedule = {

      formation:
        this.formation,

      subject:
        this.subject,

      teacher:
        this.teacher,

      dateCours:
        this.dateCours,

      startTime:
        this.startTime,

      endTime:
        this.endTime,

      room:
        this.room

    };

    this.scheduleService
      .addSchedule(schedule)
      .subscribe(() => {

        this.formation = '';
        this.subject = '';
        this.teacher = '';
        this.dateCours = '';
        this.startTime = '';
        this.endTime = '';
        this.room = '';

        this.loadSchedules();

      });

  }

  deleteSchedule(
    id: number
  ): void {

    this.scheduleService
      .deleteSchedule(id)
      .subscribe(() => {

        this.loadSchedules();

      });

  }

}