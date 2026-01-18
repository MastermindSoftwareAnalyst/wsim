/**
 * File Upload Models
 * For Excel upload functionality
 */

import { BaseEntity } from './common.model';

// File upload types
export enum FileUploadType {
  PORTFOLIO_SUMMARY = 'portfolio_summary',
  REPORTS = 'reports',
  TRANSACTIONS = 'transactions',
  CLIENTS = 'clients',
  CUSTOM = 'custom'
}

// Upload status
export enum UploadStatus {
  PENDING = 'pending',
  VALIDATING = 'validating',
  VALIDATED = 'validated',
  PROCESSING = 'processing',
  COMPLETED = 'completed',
  FAILED = 'failed',
  ROLLED_BACK = 'rolled_back'
}

// File upload record
export interface FileUpload extends BaseEntity {
  filename: string;
  originalFilename: string;
  fileSize: number;
  fileType: FileUploadType;
  uploadedBy: string;
  uploadedByName?: string;
  status: UploadStatus;
  totalRows: number;
  processedRows: number;
  successRows: number;
  failedRows: number;
  validationErrors?: ValidationError[];
  processingErrors?: ProcessingError[];
  previewData?: any[];
  metadata?: {
    columns?: string[];
    mapping?: { [key: string]: string };
    [key: string]: any;
  };
  processedAt?: Date;
  rolledBackAt?: Date;
  rolledBackBy?: string;
}

// Validation error
export interface ValidationError {
  row: number;
  column: string;
  value: any;
  error: string;
  severity: 'error' | 'warning';
}

// Processing error
export interface ProcessingError {
  row: number;
  data: any;
  error: string;
  timestamp: Date;
}

// File upload preview response
export interface FileUploadPreview {
  filename: string;
  totalRows: number;
  columns: string[];
  previewRows: any[];
  validationErrors: ValidationError[];
  isValid: boolean;
  suggestedMapping?: { [key: string]: string };
}

// Column mapping
export interface ColumnMapping {
  sourceColumn: string;
  targetField: string;
  dataType: 'string' | 'number' | 'date' | 'boolean';
  required: boolean;
  transform?: string; // Transformation function name
}

// Upload configuration
export interface UploadConfig {
  type: FileUploadType;
  allowedExtensions: string[];
  maxFileSize: number; // in bytes
  requiredColumns: string[];
  optionalColumns: string[];
  columnMapping: ColumnMapping[];
  validationRules?: ValidationRule[];
}

// Validation rule
export interface ValidationRule {
  field: string;
  type: 'required' | 'email' | 'phone' | 'number' | 'date' | 'pattern' | 'custom';
  pattern?: string;
  customValidator?: string;
  errorMessage: string;
}

// File upload request DTO
export interface FileUploadRequestDto {
  file: File;
  type: FileUploadType;
  metadata?: any;
}

// Confirm upload DTO
export interface ConfirmUploadDto {
  uploadId: string;
  columnMapping?: { [key: string]: string };
  overwriteExisting?: boolean;
}

// Rollback DTO
export interface RollbackUploadDto {
  uploadId: string;
  reason?: string;
}

// Upload history filter
export interface UploadHistoryFilter {
  type?: FileUploadType;
  status?: UploadStatus;
  uploadedBy?: string;
  dateFrom?: Date;
  dateTo?: Date;
  search?: string;
}
