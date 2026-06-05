import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class PartnerService {

  private apiUrl =
    'http://localhost:8081/api/partners';

  constructor(
    private http: HttpClient
  ) {}

  getPartners() {

    return this.http.get(
      this.apiUrl
    );

  }

  addPartner(
    partner: any
  ) {

    return this.http.post(
      this.apiUrl,
      partner
    );

  }

  deletePartner(
    id: number
  ) {

    return this.http.delete(
      `${this.apiUrl}/${id}`
    );

  }

}