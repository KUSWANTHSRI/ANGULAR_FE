import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EmployeeService, EmployeeSignup } from '../services/employee';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class Signup implements OnInit {

  rolesList: string[] = [];

  employee: EmployeeSignup = {
    name: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    joiningDate: '',
    medicalRegistrationNo: '',
    specialization: '',
    qualification: [],
    consultationFee: 0,
    availabilitySlots: [],
    password: '',
    role: ''
  };

  qualificationInput: string = '';
  availabilityInput: string = '';

  successMessage: string = '';
  errorMessage: string = '';
  loading: boolean = false;
  rolesLoading: boolean = false;

  constructor(private employeeService: EmployeeService) { }

  ngOnInit(): void {
    this.loadRoles();
  }

  loadRoles(): void {
    this.rolesLoading = true;

    this.employeeService.getRoles().subscribe({
      next: (response) => {
        this.rolesLoading = false;

        // Backend response format:
        // { success: true, message: "...", data: ["ADMIN", "DOCTOR"] }
        this.rolesList = response.data || [];

        console.log('Roles from DB:', this.rolesList);
      },
      error: (error) => {
        this.rolesLoading = false;
        console.error('Error while fetching roles:', error);
        this.errorMessage = 'Failed to load roles from database';
      }
    });
  }

  onSignup(): void {
    this.successMessage = '';
    this.errorMessage = '';

    this.employee.qualification = this.qualificationInput
      .split(',')
      .map(item => item.trim())
      .filter(item => item !== '');

    this.employee.availabilitySlots = this.availabilityInput
      .split(',')
      .map(item => item.trim())
      .filter(item => item !== '');

    if (
      !this.employee.name ||
      !this.employee.email ||
      !this.employee.phone ||
      !this.employee.department ||
      !this.employee.designation ||
      !this.employee.password ||
      !this.employee.role
    ) {
      this.errorMessage = 'Please fill all required fields';
      return;
    }

    this.loading = true;

    this.employeeService.signupEmployee(this.employee).subscribe({
      next: (response) => {
        this.loading = false;
        this.successMessage = response.message || 'Employee registered successfully';

        console.log('Signup Response:', response);

        this.resetForm();
      },
      error: (error) => {
        this.loading = false;
        console.error('Signup Error:', error);

        this.errorMessage =
          error.error?.message ||
          error.error?.errors?.[0]?.msg ||
          'Something went wrong during signup';
      }
    });
  }

  resetForm(): void {
    this.employee = {
      name: '',
      email: '',
      phone: '',
      department: '',
      designation: '',
      joiningDate: '',
      medicalRegistrationNo: '',
      specialization: '',
      qualification: [],
      consultationFee: 0,
      availabilitySlots: [],
      password: '',
      role: ''
    };

    this.qualificationInput = '';
    this.availabilityInput = '';
  }
}