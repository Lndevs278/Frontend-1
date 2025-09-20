import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormBuilder, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { Authservice } from '../authservice';

@Component({
  selector: 'signup',
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  templateUrl: './signup.html',
  styleUrl: './signup.scss'
})
export class Signup {
  signupForm: FormGroup;
  passwordStrength: 'Weak' | 'Medium' | 'Strong' | '' = '';
  showPassword = false;
  showConfirmPassword = false;
  signupError = false;
  signupErrorMessage = '';
  loading = false;

  constructor(
    private fb: FormBuilder,
    private authService: Authservice,
    private router: Router
  ) {
    this.signupForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      accountType: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required, Validators.minLength(6)]]
    }, { validators: this.passwordsMatchValidator });
  }

  toggleShowPassword() {
    this.showPassword = !this.showPassword;
  }

  toggleShowConfirmPassword() {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  passwordsMatchValidator(group: AbstractControl): ValidationErrors | null {
    const password = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return password === confirm ? null : { passwordsMismatch: true };
  }

  checkPasswordStrength(password: string) {
    let score = 0;
    if (!password) {
      this.passwordStrength = '';
      return;
    }
    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (score <= 2) {
      this.passwordStrength = 'Weak';
    } else if (score <= 4) {
      this.passwordStrength = 'Medium';
    } else {
      this.passwordStrength = 'Strong';
    }
  }

  onSubmit() {
    if (this.signupForm.valid) {
      this.signupError = false;
      this.signupErrorMessage = '';
      this.loading = true;
      this.authService.signup(this.signupForm.value).subscribe({
        next: response => {
          this.loading = false;
          if (response?.StatusCode >= 200 && response?.StatusCode < 300) {
            this.signupError = false;
            this.signupErrorMessage = '';
            // Store response data in local storage
            localStorage.setItem('user', JSON.stringify(response.Data));
            this.router.navigate(['../../content']); // Navigate on success
          } else {
            this.signupError = true;
            this.signupErrorMessage = response?.message || 'Unknown error';
          }
        },
        error: error => {
          this.loading = false;
          this.signupError = true;
          this.signupErrorMessage = error?.error?.Message || error?.message || 'Unknown error';
        }
      });
    }
  }
}
