import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class GraduateService {

  private apiUrl =
    'http://localhost:8081/api/graduates';

  constructor(
    private http: HttpClient
  ) {}

  getGraduates() {

    return this.http.get(
      this.apiUrl
    );

  }

  addGraduate(
    graduate: any
  ) {

    return this.http.post(
      this.apiUrl,
      graduate
    );

  }

  deleteGraduate(
    id: number
  ) {

    return this.http.delete(
      `${this.apiUrl}/${id}`
    );

  }

}