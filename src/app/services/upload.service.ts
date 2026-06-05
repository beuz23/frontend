import { Injectable } from '@angular/core';

import {
  HttpClient
} from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class UploadService {

  private apiUrl =
    'http://localhost:8081/api/upload';

  constructor(
    private http: HttpClient
  ) {}

  upload(
    file: File
  ) {

    const formData =
      new FormData();

    formData.append(
      'file',
      file
    );

    return this.http.post(
      this.apiUrl,
      formData,
      {
        responseType: 'text'
      }
    );

  }

}