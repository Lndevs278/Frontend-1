import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Signup } from './signup/signup';
import { Login } from './login/login';
import { Router } from '@angular/router';

@Component({
  selector: 'app-auth',
  imports: [CommonModule, Signup, Login],
  templateUrl: './auth.html',
  styleUrl: './auth.scss'
})
export class Auth {
  authType: 'login' | 'signup' = 'login';

  constructor(
    private router: Router
  ) {
    const url = this.router.url;
    console.log('Current URL:', url);
    this.authType = url.includes('signup') ? 'signup' : 'login';
  }
}
