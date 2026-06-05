import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class CommunicationService {

  private apiUrl =
    'http://localhost:8081/api/communications';

  constructor(
    private http: HttpClient
  ) {}

  getCommunications() {

    return this.http.get(
      this.apiUrl
    );

  }

  addCommunication(
    communication: any
  ) {

    return this.http.post(
      this.apiUrl,
      communication
    );

  }

  deleteCommunication(
    id: number
  ) {

    return this.http.delete(
      `${this.apiUrl}/${id}`
    );

  }

}