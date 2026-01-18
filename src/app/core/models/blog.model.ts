/**
 * Blog Management Models
 */

import { BaseEntity, Status } from './common.model';

// Blog post interface
export interface BlogPost extends BaseEntity {
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  featuredImage?: string;
  author: string;
  authorName?: string;
  category: BlogCategory;
  tags?: string[];
  status: BlogPostStatus;
  publishedAt?: Date;
  scheduledAt?: Date;
  viewCount?: number;
  likeCount?: number;

  // SEO
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string[];
}

// Blog post status
export enum BlogPostStatus {
  DRAFT = 'draft',
  PUBLISHED = 'published',
  SCHEDULED = 'scheduled',
  ARCHIVED = 'archived'
}

// Blog category interface
export interface BlogCategory extends BaseEntity {
  name: string;
  slug: string;
  description?: string;
  order: number;
  status: Status;
  postCount?: number;
}

// Create blog post DTO
export interface CreateBlogPostDto {
  title: string;
  excerpt?: string;
  content: string;
  featuredImage?: string;
  categoryId: string;
  tags?: string[];
  status?: BlogPostStatus;
  scheduledAt?: Date;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string[];
}

// Update blog post DTO
export interface UpdateBlogPostDto {
  title?: string;
  excerpt?: string;
  content?: string;
  featuredImage?: string;
  categoryId?: string;
  tags?: string[];
  status?: BlogPostStatus;
  scheduledAt?: Date;
  metaTitle?: string;
  metaDescription?: string;
  metaKeywords?: string[];
}

// Create category DTO
export interface CreateBlogCategoryDto {
  name: string;
  description?: string;
  order?: number;
  status?: Status;
}

// Update category DTO
export interface UpdateBlogCategoryDto {
  name?: string;
  description?: string;
  order?: number;
  status?: Status;
}

// Blog post filter
export interface BlogPostFilter {
  status?: BlogPostStatus;
  categoryId?: string;
  author?: string;
  search?: string;
  tags?: string[];
  dateFrom?: Date;
  dateTo?: Date;
}
