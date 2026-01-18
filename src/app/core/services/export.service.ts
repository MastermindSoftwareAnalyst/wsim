import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';

/**
 * Export Service
 * Handles data export to Excel and CSV formats
 */
@Injectable({
  providedIn: 'root'
})
export class ExportService {
  constructor(private api: ApiService) {}

  /**
   * Export table data to Excel
   */
  exportToExcel(data: any[], filename: string, sheetName: string = 'Sheet1'): void {
    // This is a client-side export using a library like xlsx
    // For server-side export, use the download method from ApiService
    console.log('Client-side Excel export:', { data, filename, sheetName });
    // Implementation with xlsx library would go here
    // import * as XLSX from 'xlsx';
    // const ws = XLSX.utils.json_to_sheet(data);
    // const wb = XLSX.utils.book_new();
    // XLSX.utils.book_append_sheet(wb, ws, sheetName);
    // XLSX.writeFile(wb, filename);
  }

  /**
   * Export table data to CSV
   */
  exportToCSV(data: any[], filename: string): void {
    if (!data || !data.length) {
      return;
    }

    // Get headers
    const headers = Object.keys(data[0]);

    // Create CSV content
    const csvContent = [
      headers.join(','), // Header row
      ...data.map(row => {
        return headers.map(header => {
          let value = row[header];

          // Handle null/undefined
          if (value === null || value === undefined) {
            return '';
          }

          // Convert to string and escape quotes
          value = String(value).replace(/"/g, '""');

          // Wrap in quotes if contains comma, newline, or quote
          if (value.includes(',') || value.includes('\n') || value.includes('"')) {
            return `"${value}"`;
          }

          return value;
        }).join(',');
      })
    ].join('\n');

    // Create blob and download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);

    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    link.style.visibility = 'hidden';

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  /**
   * Download file from server
   */
  downloadFromServer(endpoint: string, filename: string): Observable<Blob> {
    return this.api.download(endpoint, filename);
  }

  /**
   * Format data for export (remove unwanted fields, format dates, etc.)
   */
  formatDataForExport(data: any[], excludeFields: string[] = []): any[] {
    return data.map(item => {
      const formatted: any = {};

      Object.keys(item).forEach(key => {
        // Skip excluded fields
        if (excludeFields.includes(key)) {
          return;
        }

        let value = item[key];

        // Format dates
        if (value instanceof Date) {
          value = value.toLocaleDateString();
        } else if (typeof value === 'string' && this.isISODate(value)) {
          value = new Date(value).toLocaleDateString();
        }

        // Format booleans
        if (typeof value === 'boolean') {
          value = value ? 'Yes' : 'No';
        }

        // Handle objects/arrays
        if (typeof value === 'object' && value !== null) {
          value = JSON.stringify(value);
        }

        formatted[key] = value;
      });

      return formatted;
    });
  }

  /**
   * Check if string is ISO date format
   */
  private isISODate(str: string): boolean {
    const isoDateRegex = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/;
    return isoDateRegex.test(str);
  }

  /**
   * Convert bytes to readable size
   */
  formatFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  }
}
