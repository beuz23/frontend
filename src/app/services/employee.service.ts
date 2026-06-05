import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private apiUrl =
    'http://localhost:8081/api/employees';

  constructor(
    private http: HttpClient
  ) {}

  getEmployees() {

    return this.http.get(
      this.apiUrl
    );

  }

  addEmployee(
    employee: any
  ) {

    return this.http.post(
      this.apiUrl,
      employee
    );

  }

  deleteEmployee(
    id: number
  ) {

    return this.http.delete(
      `${this.apiUrl}/${id}`
    );

  }

}