import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface EmployeeSignup {
  name: string;
  email: string;
  phone: string;
  department: string;
  designation: string;
  joiningDate: string;
  medicalRegistrationNo?: string;
  specialization?: string;
  qualification: string[];
  consultationFee?: number;
  availabilitySlots: string[];
  password: string;
  role: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}
@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private employeeApiUrl = 'http://localhost:5000/api/employees';
  private nodeApiUrl = 'http://localhost:5000/api/nodes';


  private apiUrl = 'http://localhost:5000/api/employees';



  constructor(private http: HttpClient) { }

  signupEmployee(data: EmployeeSignup): Observable<any> {
    return this.http.post(`${this.employeeApiUrl}/signup-employee`, data);
  }



  getRoles(): Observable<any> {
    return this.http.get(`${this.nodeApiUrl}/roles`);
  }




  login(data: LoginRequest): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, data);
  }
}