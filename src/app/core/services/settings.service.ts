import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import {
  AppSettings,
  PageContent,
  PageType,
  UpdateGeneralSettingsDto,
  UpdateThemeSettingsDto,
  UpdateEmailSettingsDto,
  UpdatePageContentDto
} from '../models';

/**
 * Settings Management Service
 */
@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  private readonly ENDPOINTS = {
    SETTINGS: 'admin/settings',
    PAGES: 'admin/pages'
  };

  constructor(private api: ApiService) {}

  // ===== Settings Methods =====

  /**
   * Get all settings
   */
  getAllSettings(): Observable<AppSettings> {
    return this.api.get<AppSettings>(this.ENDPOINTS.SETTINGS);
  }

  /**
   * Update general settings
   */
  updateGeneralSettings(data: UpdateGeneralSettingsDto): Observable<AppSettings> {
    return this.api.put<AppSettings>(`${this.ENDPOINTS.SETTINGS}/general`, data);
  }

  /**
   * Update theme settings
   */
  updateThemeSettings(data: UpdateThemeSettingsDto): Observable<AppSettings> {
    return this.api.put<AppSettings>(`${this.ENDPOINTS.SETTINGS}/theme`, data);
  }

  /**
   * Update email settings
   */
  updateEmailSettings(data: UpdateEmailSettingsDto): Observable<AppSettings> {
    return this.api.put<AppSettings>(`${this.ENDPOINTS.SETTINGS}/email`, data);
  }

  /**
   * Update notification settings
   */
  updateNotificationSettings(data: any): Observable<AppSettings> {
    return this.api.put<AppSettings>(`${this.ENDPOINTS.SETTINGS}/notification`, data);
  }

  /**
   * Update API settings
   */
  updateApiSettings(data: any): Observable<AppSettings> {
    return this.api.put<AppSettings>(`${this.ENDPOINTS.SETTINGS}/api`, data);
  }

  /**
   * Update security settings
   */
  updateSecuritySettings(data: any): Observable<AppSettings> {
    return this.api.put<AppSettings>(`${this.ENDPOINTS.SETTINGS}/security`, data);
  }

  /**
   * Test email configuration
   */
  testEmailSettings(toEmail: string): Observable<any> {
    return this.api.post<any>(`${this.ENDPOINTS.SETTINGS}/email/test`, { toEmail });
  }

  // ===== Page Content Methods =====

  /**
   * Get page content by type
   */
  getPageContent(pageType: PageType): Observable<PageContent> {
    return this.api.get<PageContent>(`${this.ENDPOINTS.PAGES}/${pageType}`);
  }

  /**
   * Get all pages
   */
  getAllPages(): Observable<PageContent[]> {
    return this.api.get<PageContent[]>(this.ENDPOINTS.PAGES);
  }

  /**
   * Update page content
   */
  updatePageContent(pageType: PageType, data: UpdatePageContentDto): Observable<PageContent> {
    return this.api.put<PageContent>(`${this.ENDPOINTS.PAGES}/${pageType}`, data);
  }

  /**
   * Publish/Unpublish page
   */
  togglePagePublish(pageType: PageType, isPublished: boolean): Observable<PageContent> {
    return this.api.patch<PageContent>(`${this.ENDPOINTS.PAGES}/${pageType}/publish`, { isPublished });
  }
}
