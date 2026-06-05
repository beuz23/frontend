import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import {
  BudgetService
} from '../../services/budget.service';

@Component({
  selector: 'app-budgets',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './budgets.html',
  styleUrls: ['./budgets.css']
})
export class BudgetsComponent
implements OnInit {

  budgets: any[] = [];

  title = '';

  category = '';

  budgetType = '';

  amount = 0;

  yearBudget = '';

  responsiblePerson = '';

  description = '';

  constructor(
    private budgetService:
    BudgetService
  ) {}

  ngOnInit(): void {

    this.loadBudgets();

  }

  loadBudgets(): void {

    this.budgetService
      .getBudgets()
      .subscribe((data: any) => {

        this.budgets = data;

      });

  }

  addBudget(): void {

    const budget = {

      title:
        this.title,

      category:
        this.category,

      budgetType:
        this.budgetType,

      amount:
        this.amount,

      yearBudget:
        this.yearBudget,

      responsiblePerson:
        this.responsiblePerson,

      description:
        this.description

    };

    this.budgetService
      .addBudget(budget)
      .subscribe(() => {

        this.resetForm();

        this.loadBudgets();

      });

  }

  resetForm(): void {

    this.title = '';

    this.category = '';

    this.budgetType = '';

    this.amount = 0;

    this.yearBudget = '';

    this.responsiblePerson = '';

    this.description = '';

  }

  deleteBudget(
    id: number
  ): void {

    this.budgetService
      .deleteBudget(id)
      .subscribe(() => {

        this.loadBudgets();

      });

  }

}