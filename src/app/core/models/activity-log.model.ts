/**
 * Activity Log Models
 * For audit trail and user activity tracking
 */

import { BaseEntity } from './common.model';

// Activity log interface
export interface ActivityLog extends BaseEntity {
  userId: string;
  userName: string;
  userRole: string;
  action: ActivityAction;
  module: ActivityModule;
  description: string;
  ipAddress?: string;
  userAgent?: string;
  metadata?: {
    [key: string]: any;
  };
  changes?: ChangeLog[];
}

// Activity actions
export enum ActivityAction {
  LOGIN = 'login',
  LOGOUT = 'logout',
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  VIEW = 'view',
  UPLOAD = 'upload',
  DOWNLOAD = 'download',
  APPROVE = 'approve',
  REJECT = 'reject',
  SEND = 'send',
  EXPORT = 'export',
  IMPORT = 'import'
}

// Activity modules
export enum ActivityModule {
  AUTH = 'auth',
  DASHBOARD = 'dashboard',
  USERS = 'users',
  CLIENTS = 'clients',
  EMPLOYEES = 'employees',
  ADMINS = 'admins',
  ROLES = 'roles',
  FILES = 'files',
  BANNERS = 'banners',
  BLOG = 'blog',
  PAGES = 'pages',
  SETTINGS = 'settings',
  NOTIFICATIONS = 'notifications',
  PROFILE = 'profile'
}

// Change log (for tracking what changed)
export interface ChangeLog {
  field: string;
  oldValue: any;
  newValue: any;
}

// Activity log filter
export interface ActivityLogFilter {
  userId?: string;
  userRole?: string;
  action?: ActivityAction;
  module?: ActivityModule;
  dateFrom?: Date;
  dateTo?: Date;
  search?: string;
  ipAddress?: string;
}

// Activity statistics
export interface ActivityStats {
  totalActivities: number;
  uniqueUsers: number;
  byAction: {
    [key in ActivityAction]?: number;
  };
  byModule: {
    [key in ActivityModule]?: number;
  };
  recentActivities: ActivityLog[];
}

// Create activity log DTO
export interface CreateActivityLogDto {
  action: ActivityAction;
  module: ActivityModule;
  description: string;
  metadata?: any;
  changes?: ChangeLog[];
}
