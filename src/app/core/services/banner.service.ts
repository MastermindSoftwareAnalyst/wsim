import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import {
  Banner,
  CreateBannerDto,
  UpdateBannerDto,
  ReorderBannersDto,
  PaginatedResponse,
  QueryParams
} from '../models';

/**
 * Banner Management Service
 */
@Injectable({
  providedIn: 'root'
})
export class BannerService {
  private readonly ENDPOINTS = {
    BANNERS: 'admin/banners'
  };

  constructor(private api: ApiService) {}

  /**
   * Get all banners (paginated)
   */
  getBanners(queryParams?: QueryParams): Observable<PaginatedResponse<Banner>> {
    return this.api.getPaginated<Banner>(this.ENDPOINTS.BANNERS, queryParams);
  }

  /**
   * Get all banners (no pagination)
   */
  getAllBanners(): Observable<Banner[]> {
    return this.api.get<Banner[]>(`${this.ENDPOINTS.BANNERS}/all`);
  }

  /**
   * Get banner by ID
   */
  getBannerById(id: string): Observable<Banner> {
    return this.api.get<Banner>(`${this.ENDPOINTS.BANNERS}/${id}`);
  }

  /**
   * Create new banner
   */
  createBanner(data: CreateBannerDto): Observable<Banner> {
    return this.api.post<Banner>(this.ENDPOINTS.BANNERS, data);
  }

  /**
   * Update banner
   */
  updateBanner(id: string, data: UpdateBannerDto): Observable<Banner> {
    return this.api.put<Banner>(`${this.ENDPOINTS.BANNERS}/${id}`, data);
  }

  /**
   * Delete banner
   */
  deleteBanner(id: string): Observable<any> {
    return this.api.delete<any>(`${this.ENDPOINTS.BANNERS}/${id}`);
  }

  /**
   * Update banner status
   */
  updateStatus(id: string, status: string): Observable<Banner> {
    return this.api.patch<Banner>(`${this.ENDPOINTS.BANNERS}/${id}/status`, { status });
  }

  /**
   * Reorder banners
   */
  reorderBanners(data: ReorderBannersDto): Observable<any> {
    return this.api.post<any>(`${this.ENDPOINTS.BANNERS}/reorder`, data);
  }

  /**
   * Get active banners by location
   */
  getActiveBannersByLocation(location: string): Observable<Banner[]> {
    return this.api.get<Banner[]>(`${this.ENDPOINTS.BANNERS}/location/${location}`);
  }
}
