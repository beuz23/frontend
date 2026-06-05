import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class SubjectService {

  private apiUrl =
    'http://localhost:8081/api/subjects';

  constructor(
    private http: HttpClient
  ) {}

  getSubjects() {

    return this.http.get(
      this.apiUrl
    );
  }

  addSubject(
    subject: any
  ) {

    return this.http.post(
      this.apiUrl,
      subject
    );
  }

  deleteSubject(
    id: number
  ) {

    return this.http.delete(
      `${this.apiUrl}/${id}`
    );
  }
}