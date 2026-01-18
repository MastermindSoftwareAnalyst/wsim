import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import {
  FileUpload,
  FileUploadPreview,
  FileUploadType,
  ConfirmUploadDto,
  RollbackUploadDto,
  UploadHistoryFilter,
  PaginatedResponse,
  QueryParams,
  FileUploadResponse
} from '../models';

/**
 * File Upload Service
 * Handles Excel uploads and image uploads
 */
@Injectable({
  providedIn: 'root'
})
export class FileUploadService {
  private readonly ENDPOINTS = {
    UPLOAD: 'admin/files/upload',
    PREVIEW: 'admin/files/preview',
    CONFIRM: 'admin/files/confirm',
    ROLLBACK: 'admin/files/rollback',
    HISTORY: 'admin/files/history',
    DELETE: 'admin/files',
    IMAGE_UPLOAD: 'upload/image'
  };

  constructor(private api: ApiService) {}

  /**
   * Upload Excel file
   */
  uploadExcel(file: File, type: FileUploadType, metadata?: any): Observable<FileUpload> {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);
    if (metadata) {
      formData.append('metadata', JSON.stringify(metadata));
    }

    return this.api.upload<FileUpload>(this.ENDPOINTS.UPLOAD, formData);
  }

  /**
   * Get upload preview
   */
  getPreview(uploadId: string): Observable<FileUploadPreview> {
    return this.api.get<FileUploadPreview>(`${this.ENDPOINTS.PREVIEW}/${uploadId}`);
  }

  /**
   * Confirm and process upload
   */
  confirmUpload(data: ConfirmUploadDto): Observable<FileUpload> {
    return this.api.post<FileUpload>(this.ENDPOINTS.CONFIRM, data);
  }

  /**
   * Rollback upload
   */
  rollbackUpload(data: RollbackUploadDto): Observable<any> {
    return this.api.post<any>(this.ENDPOINTS.ROLLBACK, data);
  }

  /**
   * Get upload history with pagination
   */
  getHistory(queryParams?: QueryParams, filter?: UploadHistoryFilter): Observable<PaginatedResponse<FileUpload>> {
    const params = { ...queryParams, ...filter };
    return this.api.getPaginated<FileUpload>(this.ENDPOINTS.HISTORY, params);
  }

  /**
   * Get single upload by ID
   */
  getUploadById(uploadId: string): Observable<FileUpload> {
    return this.api.get<FileUpload>(`${this.ENDPOINTS.DELETE}/${uploadId}`);
  }

  /**
   * Delete upload record
   */
  deleteUpload(uploadId: string): Observable<any> {
    return this.api.delete<any>(`${this.ENDPOINTS.DELETE}/${uploadId}`);
  }

  /**
   * Upload image (for banners, blog, profile, etc.)
   */
  uploadImage(file: File, folder?: string): Observable<FileUploadResponse> {
    const formData = new FormData();
    formData.append('image', file);
    if (folder) {
      formData.append('folder', folder);
    }

    return this.api.upload<FileUploadResponse>(this.ENDPOINTS.IMAGE_UPLOAD, formData);
  }

  /**
   * Upload multiple images
   */
  uploadImages(files: File[], folder?: string): Observable<FileUploadResponse[]> {
    const formData = new FormData();
    files.forEach(file => {
      formData.append('images', file);
    });
    if (folder) {
      formData.append('folder', folder);
    }

    return this.api.upload<FileUploadResponse[]>(this.ENDPOINTS.IMAGE_UPLOAD, formData);
  }

  /**
   * Validate Excel file before upload
   */
  validateFile(file: File, allowedTypes: string[] = ['.xlsx', '.xls', '.csv']): { valid: boolean; error?: string } {
    // Check file type
    const fileName = file.name.toLowerCase();
    const hasValidExtension = allowedTypes.some(type => fileName.endsWith(type));

    if (!hasValidExtension) {
      return {
        valid: false,
        error: `Invalid file type. Allowed types: ${allowedTypes.join(', ')}`
      };
    }

    // Check file size (max 10MB)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      return {
        valid: false,
        error: 'File size exceeds 10MB limit'
      };
    }

    return { valid: true };
  }

  /**
   * Validate image file before upload
   */
  validateImage(file: File, maxSize: number = 5 * 1024 * 1024): { valid: boolean; error?: string } {
    // Check file type
    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      return {
        valid: false,
        error: 'Invalid image type. Allowed: JPEG, PNG, GIF, WebP'
      };
    }

    // Check file size
    if (file.size > maxSize) {
      const sizeMB = (maxSize / (1024 * 1024)).toFixed(0);
      return {
        valid: false,
        error: `Image size exceeds ${sizeMB}MB limit`
      };
    }

    return { valid: true };
  }

  /**
   * Get file size in readable format
   */
  getFileSize(bytes: number): string {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
  }

  /**
   * Download template Excel file
   */
  downloadTemplate(type: FileUploadType): Observable<Blob> {
    return this.api.download(`admin/files/template/${type}`, `${type}_template.xlsx`);
  }
}
