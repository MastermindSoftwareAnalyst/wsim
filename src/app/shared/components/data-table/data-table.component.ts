import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { PaginatedResponse } from '../../../core/models';

/**
 * Reusable Data Table Component
 * Features: Sorting, Pagination, Selection, Custom Actions
 */
@Component({
  selector: 'app-data-table',
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.scss']
})
export class DataTableComponent implements OnInit {
  @Input() data: any[] = [];
  @Input() columns: TableColumn[] = [];
  @Input() loading: boolean = false;
  @Input() pagination: PaginationConfig | null = null;
  @Input() selectable: boolean = false;
  @Input() actions: TableAction[] = [];
  @Input() emptyMessage: string = 'No data available';

  @Output() pageChange = new EventEmitter<number>();
  @Output() pageSizeChange = new EventEmitter<number>();
  @Output() sortChange = new EventEmitter<SortEvent>();
  @Output() rowClick = new EventEmitter<any>();
  @Output() actionClick = new EventEmitter<ActionEvent>();
  @Output() selectionChange = new EventEmitter<any[]>();

  selectedRows: Set<any> = new Set();
  allSelected: boolean = false;
  currentSort: { column: string; direction: 'asc' | 'desc' } | null = null;

  ngOnInit(): void {}

  /**
   * Handle column header click for sorting
   */
  onColumnClick(column: TableColumn): void {
    if (!column.sortable) return;

    let direction: 'asc' | 'desc' = 'asc';

    if (this.currentSort?.column === column.field) {
      direction = this.currentSort.direction === 'asc' ? 'desc' : 'asc';
    }

    this.currentSort = { column: column.field, direction };
    this.sortChange.emit({ field: column.field, direction });
  }

  /**
   * Handle row click
   */
  onRowClick(row: any): void {
    this.rowClick.emit(row);
  }

  /**
   * Handle action button click
   */
  onActionClick(action: TableAction, row: any, event: Event): void {
    event.stopPropagation();
    this.actionClick.emit({ action: action.key, row });
  }

  /**
   * Handle row selection
   */
  onRowSelect(row: any): void {
    if (this.selectedRows.has(row)) {
      this.selectedRows.delete(row);
    } else {
      this.selectedRows.add(row);
    }

    this.allSelected = this.selectedRows.size === this.data.length;
    this.selectionChange.emit(Array.from(this.selectedRows));
  }

  /**
   * Handle select all
   */
  onSelectAll(): void {
    if (this.allSelected) {
      this.selectedRows.clear();
      this.allSelected = false;
    } else {
      this.data.forEach(row => this.selectedRows.add(row));
      this.allSelected = true;
    }

    this.selectionChange.emit(Array.from(this.selectedRows));
  }

  /**
   * Check if row is selected
   */
  isRowSelected(row: any): boolean {
    return this.selectedRows.has(row);
  }

  /**
   * Handle page change
   */
  onPageChange(page: number): void {
    this.pageChange.emit(page);
  }

  /**
   * Handle page size change
   */
  onPageSizeChange(pageSize: number): void {
    this.pageSizeChange.emit(pageSize);
  }

  /**
   * Get cell value by field path
   */
  getCellValue(row: any, field: string): any {
    return field.split('.').reduce((obj, key) => obj?.[key], row);
  }

  /**
   * Get total pages
   */
  getTotalPages(): number {
    if (!this.pagination) return 1;
    return Math.ceil(this.pagination.total / this.pagination.pageSize);
  }

  /**
   * Get page numbers for pagination
   */
  getPageNumbers(): number[] {
    const totalPages = this.getTotalPages();
    const currentPage = this.pagination?.page || 1;
    const maxPages = 7;

    if (totalPages <= maxPages) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const pages: number[] = [];
    let startPage = Math.max(1, currentPage - 3);
    let endPage = Math.min(totalPages, currentPage + 3);

    if (currentPage <= 3) {
      endPage = maxPages;
    }

    if (currentPage >= totalPages - 2) {
      startPage = totalPages - maxPages + 1;
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  }

  /**
   * Check if action should be shown for row
   */
  shouldShowAction(action: TableAction, row: any): boolean {
    if (!action.showIf) return true;
    return action.showIf(row);
  }

  /**
   * Check if action is disabled for row
   */
  isActionDisabled(action: TableAction, row: any): boolean {
    if (!action.disabledIf) return false;
    return action.disabledIf(row);
  }

  /**
   * Clear selection
   */
  clearSelection(): void {
    this.selectedRows.clear();
    this.allSelected = false;
    this.selectionChange.emit([]);
  }
}

// Interfaces
export interface TableColumn {
  field: string;
  header: string;
  sortable?: boolean;
  type?: 'text' | 'number' | 'date' | 'badge' | 'image' | 'custom';
  width?: string;
  align?: 'left' | 'center' | 'right';
  format?: (value: any) => string;
  badgeClass?: (value: any) => string;
}

export interface TableAction {
  key: string;
  label: string;
  icon?: string;
  class?: string;
  showIf?: (row: any) => boolean;
  disabledIf?: (row: any) => boolean;
}

export interface PaginationConfig {
  page: number;
  pageSize: number;
  total: number;
  pageSizeOptions?: number[];
}

export interface SortEvent {
  field: string;
  direction: 'asc' | 'desc';
}

export interface ActionEvent {
  action: string;
  row: any;
}
