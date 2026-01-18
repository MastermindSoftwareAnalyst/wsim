/**
 * Role and Permission Models
 */

import { BaseEntity } from './common.model';

// Permission interface
export interface Permission {
  id: string;
  name: string;
  module: PermissionModule;
  action: PermissionAction;
  description?: string;
}

// Permission modules
export enum PermissionModule {
  DASHBOARD = 'dashboard',
  USERS = 'users',
  CLIENTS = 'clients',
  EMPLOYEES = 'employees',
  ADMINS = 'admins',
  ROLES = 'roles',
  FILES = 'files',
  CONTENT = 'content',
  BANNERS = 'banners',
  BLOG = 'blog',
  PAGES = 'pages',
  SETTINGS = 'settings',
  NOTIFICATIONS = 'notifications',
  LOGS = 'logs'
}

// Permission actions
export enum PermissionAction {
  VIEW = 'view',
  CREATE = 'create',
  EDIT = 'edit',
  DELETE = 'delete',
  UPLOAD = 'upload',
  DOWNLOAD = 'download',
  SEND = 'send',
  APPROVE = 'approve',
  REJECT = 'reject'
}

// Role interface
export interface Role extends BaseEntity {
  name: string;
  displayName: string;
  description?: string;
  permissions: Permission[];
  isSystem: boolean; // System roles cannot be deleted
  userCount?: number;
}

// Predefined role types
export enum RoleType {
  MASTER_ADMIN = 'master_admin',
  ADMIN = 'admin',
  EMPLOYEE = 'employee',
  CLIENT = 'client'
}

// Role creation DTO
export interface CreateRoleDto {
  name: string;
  displayName: string;
  description?: string;
  permissionIds: string[];
}

// Role update DTO
export interface UpdateRoleDto {
  displayName?: string;
  description?: string;
  permissionIds?: string[];
}
