import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class FormationService {

  private apiUrl =
    'http://localhost:8081/api/formations';

  constructor(
    private http: HttpClient
  ) {}

  getFormations() {

    return this.http.get(
      this.apiUrl
    );
  }

  addFormation(
    formation: any
  ) {

    return this.http.post(
      this.apiUrl,
      formation
    );
  }

  deleteFormation(
    id: number
  ) {

    return this.http.delete(
      `${this.apiUrl}/${id}`
    );
  }
}