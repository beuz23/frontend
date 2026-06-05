import { Component } from '@angular/core';

import { CommonModule }
from '@angular/common';

import { FormsModule }
from '@angular/forms';

import { Router }
from '@angular/router';

import { AuthService }
from '../../services/auth.service';

@Component({

  selector: 'app-login',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './login.html',

  styleUrls: ['./login.css']

})

export class LoginComponent {

  email = '';

  password = '';

  errorMessage = '';

  constructor(

    private authService: AuthService,

    private router: Router

  ) {}

  onLogin() {

    this.errorMessage = '';

    this.authService.login(

      this.email,

      this.password

    ).subscribe({

      next: (response: any) => {

        console.log(response);

        localStorage.setItem(
          'token',
          response.token
        );

        localStorage.setItem(
          'role',
          response.role
        );

        this.router.navigate([
          '/dashboard'
        ]);
      },

      error: (error) => {

        console.log(error);

        this.errorMessage =
          'Email ou mot de passe incorrect';
      }
    });
  }
}