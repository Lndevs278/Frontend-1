import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { Authservice } from '../authservice';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'login',
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})
export class Login {
  loginForm: FormGroup;
  loading = false;
  loginError = false;

  constructor(
    private fb: FormBuilder,
    private authService: Authservice,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  onSubmit() {
    if (this.loginForm.valid) {
      this.loading = true;
      this.loginError = false;
      this.authService.login(this.loginForm.value).subscribe({
        next: response => {
          if (response?.StatusCode >= 200 && response?.StatusCode < 300) {
            // Successful login
            this.loading = false;
            this.loginError = false;
            // Store response data in local storage
            localStorage.setItem('user', JSON.stringify(response.Data));
            this.router.navigate(['../../content']); // Navigate on success
          } else {
            // Non-200 status
            this.loading = false;
            this.loginError = true;
          }
        },
        error: error => {
          this.loading = false;
          this.loginError = true;
        }
      });
    }
  }
}
