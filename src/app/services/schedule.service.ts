import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ScheduleService {

  private apiUrl =
    'http://localhost:8081/api/schedules';

  constructor(
    private http: HttpClient
  ) {}

  getSchedules() {

    return this.http.get(
      this.apiUrl
    );

  }

  addSchedule(
    schedule: any
  ) {

    return this.http.post(
      this.apiUrl,
      schedule
    );

  }

  deleteSchedule(
    id: number
  ) {

    return this.http.delete(
      `${this.apiUrl}/${id}`
    );

  }

}