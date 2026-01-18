/**
 * Notification Management Models
 */

import { BaseEntity } from './common.model';

// Notification interface (extends existing)
export interface Notification extends BaseEntity {
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  actionUrl?: string;
  imageUrl?: string;
  recipients?: string[]; // User IDs
  recipientType?: RecipientType;
  recipientRole?: string;
  senderId?: string;
  senderName?: string;
  scheduledAt?: Date;
  sentAt?: Date;
  readAt?: Date;
  metadata?: any;
}

// Notification types
export enum NotificationType {
  INFO = 'info',
  SUCCESS = 'success',
  WARNING = 'warning',
  ALERT = 'alert',
  PROMO = 'promo',
  SYSTEM = 'system'
}

// Recipient types
export enum RecipientType {
  ALL = 'all',
  ROLE = 'role',
  SPECIFIC = 'specific'
}

// Create notification DTO
export interface CreateNotificationDto {
  type: NotificationType;
  title: string;
  message: string;
  actionUrl?: string;
  imageUrl?: string;
  recipientType: RecipientType;
  recipientRole?: string;
  recipientIds?: string[];
  scheduledAt?: Date;
  metadata?: any;
}

// Bulk notification DTO
export interface BulkNotificationDto {
  type: NotificationType;
  title: string;
  message: string;
  actionUrl?: string;
  imageUrl?: string;
  recipientType: RecipientType;
  recipientRole?: string;
  recipientIds?: string[];
}

// Notification filter
export interface NotificationFilter {
  type?: NotificationType;
  recipientType?: RecipientType;
  isRead?: boolean;
  dateFrom?: Date;
  dateTo?: Date;
  search?: string;
}

// Notification statistics
export interface NotificationStats {
  total: number;
  sent: number;
  scheduled: number;
  read: number;
  unread: number;
  byType: {
    [key in NotificationType]?: number;
  };
}
