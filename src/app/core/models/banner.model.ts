/**
 * Banner Management Models
 */

import { BaseEntity, Status } from './common.model';

// Banner interface
export interface Banner extends BaseEntity {
  title: string;
  description?: string;
  imageUrl: string;
  linkUrl?: string;
  linkText?: string;
  order: number;
  status: Status;
  displayLocation: BannerLocation;
  startDate?: Date;
  endDate?: Date;
  clickCount?: number;
  impressionCount?: number;
}

// Banner display locations
export enum BannerLocation {
  HOME_TOP = 'home_top',
  HOME_MIDDLE = 'home_middle',
  HOME_BOTTOM = 'home_bottom',
  DASHBOARD = 'dashboard',
  PORTFOLIO = 'portfolio',
  SIDEBAR = 'sidebar',
  POPUP = 'popup'
}

// Create banner DTO
export interface CreateBannerDto {
  title: string;
  description?: string;
  imageUrl: string;
  linkUrl?: string;
  linkText?: string;
  order?: number;
  status?: Status;
  displayLocation: BannerLocation;
  startDate?: Date;
  endDate?: Date;
}

// Update banner DTO
export interface UpdateBannerDto {
  title?: string;
  description?: string;
  imageUrl?: string;
  linkUrl?: string;
  linkText?: string;
  order?: number;
  status?: Status;
  displayLocation?: BannerLocation;
  startDate?: Date;
  endDate?: Date;
}

// Reorder banners DTO
export interface ReorderBannersDto {
  bannerIds: string[]; // Ordered array of banner IDs
}
