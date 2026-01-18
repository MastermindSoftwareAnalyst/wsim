/**
 * Settings Management Models
 */

import { BaseEntity } from './common.model';

// Application settings
export interface AppSettings extends BaseEntity {
  general: GeneralSettings;
  theme: ThemeSettings;
  email: EmailSettings;
  notification: NotificationSettings;
  api: ApiSettings;
  security: SecuritySettings;
}

// General settings
export interface GeneralSettings {
  siteName: string;
  siteDescription?: string;
  siteUrl?: string;
  supportEmail?: string;
  supportPhone?: string;
  address?: string;
  timezone?: string;
  language?: string;
  currency?: string;
}

// Theme settings
export interface ThemeSettings {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  logoUrl?: string;
  faviconUrl?: string;
  loginBackgroundUrl?: string;
  defaultTheme: 'light' | 'dark' | 'system';
  allowUserThemeChange: boolean;
}

// Email settings
export interface EmailSettings {
  smtpHost?: string;
  smtpPort?: number;
  smtpUser?: string;
  smtpPassword?: string;
  smtpSecure?: boolean;
  fromEmail?: string;
  fromName?: string;
  replyToEmail?: string;
  emailTemplates?: EmailTemplate[];
}

// Email template
export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  variables?: string[];
}

// Notification settings
export interface NotificationSettings {
  enableEmailNotifications: boolean;
  enablePushNotifications: boolean;
  enableSmsNotifications: boolean;
  defaultNotificationPreferences: {
    [key: string]: boolean;
  };
  notificationTemplates?: NotificationTemplate[];
}

// Notification template
export interface NotificationTemplate {
  id: string;
  type: string;
  title: string;
  message: string;
  variables?: string[];
}

// API settings
export interface ApiSettings {
  apiUrl?: string;
  apiTimeout?: number;
  externalApis?: {
    [key: string]: ExternalApiConfig;
  };
}

// External API configuration
export interface ExternalApiConfig {
  name: string;
  baseUrl: string;
  apiKey?: string;
  enabled: boolean;
}

// Security settings
export interface SecuritySettings {
  sessionTimeout: number; // in seconds
  otpExpiry: number; // in seconds
  mpinExpiry: number; // in seconds
  maxLoginAttempts: number;
  lockoutDuration: number; // in minutes
  passwordMinLength: number;
  passwordRequireUppercase: boolean;
  passwordRequireLowercase: boolean;
  passwordRequireNumbers: boolean;
  passwordRequireSpecialChars: boolean;
  enableTwoFactorAuth: boolean;
}

// Page content settings (About Us, Contact, etc.)
export interface PageContent extends BaseEntity {
  pageType: PageType;
  title: string;
  content: string;
  metaTitle?: string;
  metaDescription?: string;
  isPublished: boolean;
}

// Page types
export enum PageType {
  ABOUT_US = 'about_us',
  CONTACT = 'contact',
  PRIVACY_POLICY = 'privacy_policy',
  TERMS_OF_SERVICE = 'terms_of_service',
  FAQ = 'faq',
  CUSTOM = 'custom'
}

// Update settings DTOs
export interface UpdateGeneralSettingsDto {
  siteName?: string;
  siteDescription?: string;
  siteUrl?: string;
  supportEmail?: string;
  supportPhone?: string;
  address?: string;
  timezone?: string;
  language?: string;
  currency?: string;
}

export interface UpdateThemeSettingsDto {
  primaryColor?: string;
  secondaryColor?: string;
  accentColor?: string;
  logoUrl?: string;
  faviconUrl?: string;
  loginBackgroundUrl?: string;
  defaultTheme?: 'light' | 'dark' | 'system';
  allowUserThemeChange?: boolean;
}

export interface UpdateEmailSettingsDto {
  smtpHost?: string;
  smtpPort?: number;
  smtpUser?: string;
  smtpPassword?: string;
  smtpSecure?: boolean;
  fromEmail?: string;
  fromName?: string;
  replyToEmail?: string;
}

export interface UpdatePageContentDto {
  title?: string;
  content?: string;
  metaTitle?: string;
  metaDescription?: string;
  isPublished?: boolean;
}
