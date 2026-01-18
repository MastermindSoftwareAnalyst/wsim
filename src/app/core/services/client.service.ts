import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import {
  Client,
  CreateClientDto,
  UpdateClientDto,
  PaginatedResponse,
  QueryParams
} from '../models';

/**
 * Client Management Service
 */
@Injectable({
  providedIn: 'root'
})
export class ClientService {
  private readonly ENDPOINTS = {
    CLIENTS: 'admin/clients'
  };

  constructor(private api: ApiService) {}

  /**
   * Get all clients (paginated)
   */
  getClients(queryParams?: QueryParams): Observable<PaginatedResponse<Client>> {
    return this.api.getPaginated<Client>(this.ENDPOINTS.CLIENTS, queryParams);
  }

  /**
   * Get client by ID
   */
  getClientById(id: string): Observable<Client> {
    return this.api.get<Client>(`${this.ENDPOINTS.CLIENTS}/${id}`);
  }

  /**
   * Create new client
   */
  createClient(data: CreateClientDto): Observable<Client> {
    return this.api.post<Client>(this.ENDPOINTS.CLIENTS, data);
  }

  /**
   * Update client
   */
  updateClient(id: string, data: UpdateClientDto): Observable<Client> {
    return this.api.put<Client>(`${this.ENDPOINTS.CLIENTS}/${id}`, data);
  }

  /**
   * Delete client
   */
  deleteClient(id: string): Observable<any> {
    return this.api.delete<any>(`${this.ENDPOINTS.CLIENTS}/${id}`);
  }

  /**
   * Update client status
   */
  updateStatus(id: string, status: string): Observable<Client> {
    return this.api.patch<Client>(`${this.ENDPOINTS.CLIENTS}/${id}/status`, { status });
  }

  /**
   * Approve KYC
   */
  approveKyc(id: string): Observable<Client> {
    return this.api.post<Client>(`${this.ENDPOINTS.CLIENTS}/${id}/kyc/approve`, {});
  }

  /**
   * Reject KYC
   */
  rejectKyc(id: string, reason: string): Observable<Client> {
    return this.api.post<Client>(`${this.ENDPOINTS.CLIENTS}/${id}/kyc/reject`, { reason });
  }

  /**
   * Get client statistics
   */
  getStatistics(): Observable<any> {
    return this.api.get<any>(`${this.ENDPOINTS.CLIENTS}/statistics`);
  }

  /**
   * Export clients to Excel
   */
  exportToExcel(queryParams?: QueryParams): Observable<Blob> {
    return this.api.download(`${this.ENDPOINTS.CLIENTS}/export`, 'clients.xlsx');
  }
}
