import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { EmployeeService } from '../services/employee';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  // Reactive form variable
  loginForm: FormGroup;

  // Used for show/hide password
  showPassword: boolean = false;

  // Used for button loading state
  isLoading: boolean = false;

  constructor(private fb: FormBuilder, private employeeService: EmployeeService) {

    // Login form with only email and password
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required]]
    });
  }

  // Easy getters for validation in HTML
  get email() {
    return this.loginForm.get('email');
  }

  get password() {
    return this.loginForm.get('password');
  }

  // Toggle password visibility
  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  // Submit login form
  onSubmit(): void {

    // Mark all fields as touched to show validation messages
    this.loginForm.markAllAsTouched();

    if (this.loginForm.invalid) {
      return;
    }

    this.isLoading = true;

    const loginData = {
      email: this.loginForm.value.email,
      password: this.loginForm.value.password
    };

    console.log('Login Form Data:', loginData);

    // Placeholder for backend API call
    this.employeeService.login(loginData).subscribe({
      next: (response) => {
        console.log('Login Response:', response);
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Login Error:', error);
        this.isLoading = false;
      }
    });
  }

  // Later you can connect backend API here
  login(data: { email: string; password: string }): void {

    console.log('Backend API will be called here:', data);

    // Temporary loading simulation
    setTimeout(() => {
      this.isLoading = false;
      alert('Login form submitted successfully!');
    }, 1500);
  }
}