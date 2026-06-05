import { Injectable } from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

@Injectable({

  providedIn: 'root'

})
export class MeetingService {

  private apiUrl =
    'http://localhost:8081/api/meetings';

  constructor(
    private http: HttpClient
  ) {}

  getMeetings() {

    return this.http.get(
      this.apiUrl
    );

  }

  addMeeting(
    meeting: any
  ) {

    return this.http.post(

      this.apiUrl,

      meeting

    );

  }

  deleteMeeting(
    id: number
  ) {

    return this.http.delete(

      `${this.apiUrl}/${id}`

    );

  }

}