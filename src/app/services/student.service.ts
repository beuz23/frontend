import { Injectable } from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

import * as XLSX from 'xlsx';

@Injectable({

  providedIn: 'root'

})
export class StudentService {

  private apiUrl =
    'http://localhost:8081/api/students';

  constructor(
    private http: HttpClient
  ) {}

  getStudents() {

    return this.http.get(
      this.apiUrl
    );

  }

  getStudent(
    id: number
  ) {

    return this.http.get(

      `${this.apiUrl}/${id}`

    );

  }

  addStudent(
    student: any
  ) {

    return this.http.post(

      this.apiUrl,

      student

    );

  }

  updateStudent(

    id: number,

    student: any

  ) {

    return this.http.put(

      `${this.apiUrl}/${id}`,

      student

    );

  }

  deleteStudent(
    id: number
  ) {

    return this.http.delete(

      `${this.apiUrl}/${id}`

    );

  }

  exportToExcel(
    students: any[]
  ): void {

    const worksheet =
      XLSX.utils.json_to_sheet(
        students
      );

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(

      workbook,

      worksheet,

      'Etudiants'

    );

    XLSX.writeFile(

      workbook,

      'etudiants.xlsx'

    );

  }

}