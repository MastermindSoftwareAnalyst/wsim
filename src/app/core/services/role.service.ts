import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import {
  Role,
  Permission,
  CreateRoleDto,
  UpdateRoleDto,
  PaginatedResponse,
  QueryParams
} from '../models';

/**
 * Role Management Service
 */
@Injectable({
  providedIn: 'root'
})
export class RoleService {
  private readonly ENDPOINTS = {
    ROLES: 'admin/roles',
    PERMISSIONS: 'admin/permissions'
  };

  constructor(private api: ApiService) {}

  /**
   * Get all roles (paginated)
   */
  getRoles(queryParams?: QueryParams): Observable<PaginatedResponse<Role>> {
    return this.api.getPaginated<Role>(this.ENDPOINTS.ROLES, queryParams);
  }

  /**
   * Get all roles (no pagination)
   */
  getAllRoles(): Observable<Role[]> {
    return this.api.get<Role[]>(`${this.ENDPOINTS.ROLES}/all`);
  }

  /**
   * Get role by ID
   */
  getRoleById(id: string): Observable<Role> {
    return this.api.get<Role>(`${this.ENDPOINTS.ROLES}/${id}`);
  }

  /**
   * Create new role
   */
  createRole(data: CreateRoleDto): Observable<Role> {
    return this.api.post<Role>(this.ENDPOINTS.ROLES, data);
  }

  /**
   * Update role
   */
  updateRole(id: string, data: UpdateRoleDto): Observable<Role> {
    return this.api.put<Role>(`${this.ENDPOINTS.ROLES}/${id}`, data);
  }

  /**
   * Delete role
   */
  deleteRole(id: string): Observable<any> {
    return this.api.delete<any>(`${this.ENDPOINTS.ROLES}/${id}`);
  }

  /**
   * Get all permissions
   */
  getAllPermissions(): Observable<Permission[]> {
    return this.api.get<Permission[]>(this.ENDPOINTS.PERMISSIONS);
  }

  /**
   * Get permissions grouped by module
   */
  getPermissionsByModule(): Observable<{ [module: string]: Permission[] }> {
    return this.api.get<{ [module: string]: Permission[] }>(`${this.ENDPOINTS.PERMISSIONS}/by-module`);
  }

  /**
   * Assign permissions to role
   */
  assignPermissions(roleId: string, permissionIds: string[]): Observable<Role> {
    return this.api.post<Role>(`${this.ENDPOINTS.ROLES}/${roleId}/permissions`, { permissionIds });
  }
}
