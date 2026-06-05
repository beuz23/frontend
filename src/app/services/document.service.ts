import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class DocumentService {

  private apiUrl =
    'http://localhost:8081/api/documents';

  constructor(
    private http: HttpClient
  ) {}

  getDocuments() {

    return this.http.get(
      this.apiUrl
    );

  }

  addDocument(
    document: any
  ) {

    return this.http.post(
      this.apiUrl,
      document
    );

  }

  deleteDocument(
    id: number
  ) {

    return this.http.delete(
      `${this.apiUrl}/${id}`
    );

  }

}