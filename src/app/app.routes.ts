import { Routes } from '@angular/router';

import { LoginComponent } from './pages/login/login';
import { DashboardComponent } from './pages/dashboard/dashboard';

import { StudentsComponent } from './pages/students/students';
import { Formations } from './pages/formations/formations';
import { TeachersComponent } from './pages/teachers/teachers';
import { EmployeesComponent } from './pages/employees/employees';

import { SubjectsComponent } from './pages/subjects/subjects';
import { GradesComponent } from './pages/grades/grades';

import { SchedulesComponent } from './pages/schedules/schedules';
import { CommunicationsComponent } from './pages/communications/communications';
import { DocumentsComponent } from './pages/documents/documents';

import { BudgetsComponent } from './pages/budgets/budgets';

import { PartnersComponent } from './pages/partners/partners';
import { InternshipsComponent } from './pages/internships/internships';
import { GraduatesComponent } from './pages/graduates/graduates';
import { MeetingsComponent }
from './pages/meetings/meetings';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [

  { path: '', component: LoginComponent },

  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [authGuard]
  },

  {
    path: 'students',
    component: StudentsComponent,
    canActivate: [authGuard]
  },

  {
    path: 'formations',
    component: Formations,
    canActivate: [authGuard]
  },

  {
    path: 'teachers',
    component: TeachersComponent,
    canActivate: [authGuard]
  },

  {
    path: 'employees',
    component: EmployeesComponent,
    canActivate: [authGuard]
  },

  {
    path: 'subjects',
    component: SubjectsComponent,
    canActivate: [authGuard]
  },

  {
    path: 'grades',
    component: GradesComponent,
    canActivate: [authGuard]
  },

  {
    path: 'schedules',
    component: SchedulesComponent,
    canActivate: [authGuard]
  },

  {
    path: 'communications',
    component: CommunicationsComponent,
    canActivate: [authGuard]
  },

  {
    path: 'documents',
    component: DocumentsComponent,
    canActivate: [authGuard]
  },

  {
    path: 'budgets',
    component: BudgetsComponent,
    canActivate: [authGuard]
  },

  {
    path: 'partners',
    component: PartnersComponent,
    canActivate: [authGuard]
  },

  {
    path: 'internships',
    component: InternshipsComponent,
    canActivate: [authGuard]
  },

  {
    path: 'graduates',
    component: GraduatesComponent,
    canActivate: [authGuard]
  },
{
  path: 'meetings',
  component: MeetingsComponent,
  canActivate: [authGuard]
},
];