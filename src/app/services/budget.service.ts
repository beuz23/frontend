import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class BudgetService {

  private apiUrl =
    'http://localhost:8081/api/budgets';

  constructor(
    private http: HttpClient
  ) {}

  getBudgets() {

    return this.http.get(
      this.apiUrl
    );

  }

  addBudget(
    budget: any
  ) {

    return this.http.post(
      this.apiUrl,
      budget
    );

  }

  deleteBudget(
    id: number
  ) {

    return this.http.delete(
      `${this.apiUrl}/${id}`
    );

  }

}