import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import {
  ActivityLog,
  ActivityStats,
  ActivityLogFilter,
  CreateActivityLogDto,
  PaginatedResponse,
  QueryParams
} from '../models';

/**
 * Activity Log Service
 * For audit trail and user activity tracking
 */
@Injectable({
  providedIn: 'root'
})
export class ActivityLogService {
  private readonly ENDPOINTS = {
    LOGS: 'admin/activity-logs',
    STATS: 'admin/activity-logs/statistics'
  };

  constructor(private api: ApiService) {}

  /**
   * Get activity logs (paginated)
   */
  getLogs(queryParams?: QueryParams, filter?: ActivityLogFilter): Observable<PaginatedResponse<ActivityLog>> {
    const params = { ...queryParams, ...filter };
    return this.api.getPaginated<ActivityLog>(this.ENDPOINTS.LOGS, params);
  }

  /**
   * Get activity log by ID
   */
  getLogById(id: string): Observable<ActivityLog> {
    return this.api.get<ActivityLog>(`${this.ENDPOINTS.LOGS}/${id}`);
  }

  /**
   * Create activity log
   */
  createLog(data: CreateActivityLogDto): Observable<ActivityLog> {
    return this.api.post<ActivityLog>(this.ENDPOINTS.LOGS, data);
  }

  /**
   * Get activity statistics
   */
  getStatistics(dateFrom?: Date, dateTo?: Date): Observable<ActivityStats> {
    const params: any = {};
    if (dateFrom) params.dateFrom = dateFrom;
    if (dateTo) params.dateTo = dateTo;
    return this.api.get<ActivityStats>(this.ENDPOINTS.STATS, params);
  }

  /**
   * Export logs to Excel
   */
  exportToExcel(filter?: ActivityLogFilter): Observable<Blob> {
    return this.api.download(`${this.ENDPOINTS.LOGS}/export`, 'activity-logs.xlsx');
  }

  /**
   * Delete old logs (older than specified days)
   */
  deleteOldLogs(days: number): Observable<any> {
    return this.api.delete<any>(`${this.ENDPOINTS.LOGS}/cleanup?days=${days}`);
  }

  /**
   * Helper: Log user action (convenience method)
   */
  log(action: string, module: string, description: string, metadata?: any): Observable<ActivityLog> {
    return this.createLog({
      action: action as any,
      module: module as any,
      description,
      metadata
    });
  }
}
