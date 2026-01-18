import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import {
  Employee,
  Admin,
  CreateEmployeeDto,
  CreateAdminDto,
  UpdateEmployeeDto,
  UpdateAdminDto,
  PaginatedResponse,
  QueryParams
} from '../models';

/**
 * Employee and Admin Management Service
 */
@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private readonly ENDPOINTS = {
    EMPLOYEES: 'admin/employees',
    ADMINS: 'admin/admins'
  };

  constructor(private api: ApiService) {}

  // ===== Employee Methods =====

  /**
   * Get all employees (paginated)
   */
  getEmployees(queryParams?: QueryParams): Observable<PaginatedResponse<Employee>> {
    return this.api.getPaginated<Employee>(this.ENDPOINTS.EMPLOYEES, queryParams);
  }

  /**
   * Get employee by ID
   */
  getEmployeeById(id: string): Observable<Employee> {
    return this.api.get<Employee>(`${this.ENDPOINTS.EMPLOYEES}/${id}`);
  }

  /**
   * Create new employee
   */
  createEmployee(data: CreateEmployeeDto): Observable<Employee> {
    return this.api.post<Employee>(this.ENDPOINTS.EMPLOYEES, data);
  }

  /**
   * Update employee
   */
  updateEmployee(id: string, data: UpdateEmployeeDto): Observable<Employee> {
    return this.api.put<Employee>(`${this.ENDPOINTS.EMPLOYEES}/${id}`, data);
  }

  /**
   * Delete employee
   */
  deleteEmployee(id: string): Observable<any> {
    return this.api.delete<any>(`${this.ENDPOINTS.EMPLOYEES}/${id}`);
  }

  /**
   * Update employee status
   */
  updateEmployeeStatus(id: string, status: string): Observable<Employee> {
    return this.api.patch<Employee>(`${this.ENDPOINTS.EMPLOYEES}/${id}/status`, { status });
  }

  // ===== Admin Methods =====

  /**
   * Get all admins (paginated)
   */
  getAdmins(queryParams?: QueryParams): Observable<PaginatedResponse<Admin>> {
    return this.api.getPaginated<Admin>(this.ENDPOINTS.ADMINS, queryParams);
  }

  /**
   * Get admin by ID
   */
  getAdminById(id: string): Observable<Admin> {
    return this.api.get<Admin>(`${this.ENDPOINTS.ADMINS}/${id}`);
  }

  /**
   * Create new admin
   */
  createAdmin(data: CreateAdminDto): Observable<Admin> {
    return this.api.post<Admin>(this.ENDPOINTS.ADMINS, data);
  }

  /**
   * Update admin
   */
  updateAdmin(id: string, data: UpdateAdminDto): Observable<Admin> {
    return this.api.put<Admin>(`${this.ENDPOINTS.ADMINS}/${id}`, data);
  }

  /**
   * Delete admin
   */
  deleteAdmin(id: string): Observable<any> {
    return this.api.delete<any>(`${this.ENDPOINTS.ADMINS}/${id}`);
  }

  /**
   * Update admin status
   */
  updateAdminStatus(id: string, status: string): Observable<Admin> {
    return this.api.patch<Admin>(`${this.ENDPOINTS.ADMINS}/${id}/status`, { status });
  }

  /**
   * Export employees to Excel
   */
  exportEmployeesToExcel(): Observable<Blob> {
    return this.api.download(`${this.ENDPOINTS.EMPLOYEES}/export`, 'employees.xlsx');
  }

  /**
   * Export admins to Excel
   */
  exportAdminsToExcel(): Observable<Blob> {
    return this.api.download(`${this.ENDPOINTS.ADMINS}/export`, 'admins.xlsx');
  }
}
