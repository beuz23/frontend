import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TeacherService {

  private apiUrl =
    'http://localhost:8081/api/teachers';

  constructor(
    private http: HttpClient
  ) {}

  getTeachers() {
    return this.http.get(this.apiUrl);
  }

  addTeacher(teacher: any) {
    return this.http.post(
      this.apiUrl,
      teacher
    );
  }

  deleteTeacher(id: number) {
    return this.http.delete(
      `${this.apiUrl}/${id}`
    );
  }
  updateTeacher(
  id: number,
  teacher: any
) {

  return this.http.put(
    `${this.apiUrl}/${id}`,
    teacher
  );
}
}