import { Component, OnInit } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import {
  EmployeeService
} from '../../services/employee.service';

@Component({
  selector: 'app-employees',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './employees.html',
  styleUrls: ['./employees.css']
})
export class EmployeesComponent
implements OnInit {

  employees: any[] = [];

  matricule = '';

  firstname = '';

  lastname = '';

  email = '';

  phone = '';

  position = '';

  department = '';

  hireDate = '';

  personnelType = '';

  constructor(
    private employeeService:
    EmployeeService
  ) {}

  ngOnInit(): void {

    this.loadEmployees();

  }

  loadEmployees(): void {

    this.employeeService
      .getEmployees()
      .subscribe((data: any) => {

        this.employees = data;

      });

  }

  addEmployee(): void {

    const employee = {

      matricule:
        this.matricule,

      firstname:
        this.firstname,

      lastname:
        this.lastname,

      email:
        this.email,

      phone:
        this.phone,

      position:
        this.position,

      department:
        this.department,

      hireDate:
        this.hireDate,

      personnelType:
        this.personnelType

    };

    this.employeeService
      .addEmployee(employee)
      .subscribe(() => {

        this.resetForm();

        this.loadEmployees();

      });

  }

  resetForm(): void {

    this.matricule = '';

    this.firstname = '';

    this.lastname = '';

    this.email = '';

    this.phone = '';

    this.position = '';

    this.department = '';

    this.hireDate = '';

    this.personnelType = '';

  }

  deleteEmployee(
    id: number
  ): void {

    this.employeeService
      .deleteEmployee(id)
      .subscribe(() => {

        this.loadEmployees();

      });

  }

}