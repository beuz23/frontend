import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class InternshipService {

  private apiUrl =
    'http://localhost:8081/api/internships';

  constructor(
    private http: HttpClient
  ) {}

  getInternships() {

    return this.http.get(
      this.apiUrl
    );

  }

  addInternship(
    internship: any
  ) {

    return this.http.post(
      this.apiUrl,
      internship
    );

  }

  deleteInternship(
    id: number
  ) {

    return this.http.delete(
      `${this.apiUrl}/${id}`
    );

  }

}