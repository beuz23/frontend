import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class GradeService {

  private apiUrl =
    'http://localhost:8081/api/grades';

  constructor(
    private http: HttpClient
  ) {}

  getGrades() {

    return this.http.get(
      this.apiUrl
    );

  }

  addGrade(
    grade: any
  ) {

    return this.http.post(
      this.apiUrl,
      grade
    );

  }

  deleteGrade(
    id: number
  ) {

    return this.http.delete(
      `${this.apiUrl}/${id}`
    );

  }

  getAverage(
    studentName: string
  ) {

    return this.http.get(
      `${this.apiUrl}/average/${studentName}`
    );

  }

  getRanking() {

    return this.http.get(
      `${this.apiUrl}/ranking`
    );

  }

}