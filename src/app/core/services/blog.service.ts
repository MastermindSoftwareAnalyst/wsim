import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import {
  BlogPost,
  BlogCategory,
  CreateBlogPostDto,
  UpdateBlogPostDto,
  CreateBlogCategoryDto,
  UpdateBlogCategoryDto,
  BlogPostFilter,
  PaginatedResponse,
  QueryParams
} from '../models';

/**
 * Blog Management Service
 */
@Injectable({
  providedIn: 'root'
})
export class BlogService {
  private readonly ENDPOINTS = {
    POSTS: 'admin/blog/posts',
    CATEGORIES: 'admin/blog/categories'
  };

  constructor(private api: ApiService) {}

  // ===== Blog Post Methods =====

  /**
   * Get all blog posts (paginated)
   */
  getPosts(queryParams?: QueryParams, filter?: BlogPostFilter): Observable<PaginatedResponse<BlogPost>> {
    const params = { ...queryParams, ...filter };
    return this.api.getPaginated<BlogPost>(this.ENDPOINTS.POSTS, params);
  }

  /**
   * Get blog post by ID
   */
  getPostById(id: string): Observable<BlogPost> {
    return this.api.get<BlogPost>(`${this.ENDPOINTS.POSTS}/${id}`);
  }

  /**
   * Get blog post by slug
   */
  getPostBySlug(slug: string): Observable<BlogPost> {
    return this.api.get<BlogPost>(`${this.ENDPOINTS.POSTS}/slug/${slug}`);
  }

  /**
   * Create new blog post
   */
  createPost(data: CreateBlogPostDto): Observable<BlogPost> {
    return this.api.post<BlogPost>(this.ENDPOINTS.POSTS, data);
  }

  /**
   * Update blog post
   */
  updatePost(id: string, data: UpdateBlogPostDto): Observable<BlogPost> {
    return this.api.put<BlogPost>(`${this.ENDPOINTS.POSTS}/${id}`, data);
  }

  /**
   * Delete blog post
   */
  deletePost(id: string): Observable<any> {
    return this.api.delete<any>(`${this.ENDPOINTS.POSTS}/${id}`);
  }

  /**
   * Publish blog post
   */
  publishPost(id: string): Observable<BlogPost> {
    return this.api.post<BlogPost>(`${this.ENDPOINTS.POSTS}/${id}/publish`, {});
  }

  /**
   * Unpublish blog post (set to draft)
   */
  unpublishPost(id: string): Observable<BlogPost> {
    return this.api.post<BlogPost>(`${this.ENDPOINTS.POSTS}/${id}/unpublish`, {});
  }

  /**
   * Schedule blog post
   */
  schedulePost(id: string, scheduledAt: Date): Observable<BlogPost> {
    return this.api.post<BlogPost>(`${this.ENDPOINTS.POSTS}/${id}/schedule`, { scheduledAt });
  }

  // ===== Blog Category Methods =====

  /**
   * Get all categories (paginated)
   */
  getCategories(queryParams?: QueryParams): Observable<PaginatedResponse<BlogCategory>> {
    return this.api.getPaginated<BlogCategory>(this.ENDPOINTS.CATEGORIES, queryParams);
  }

  /**
   * Get all categories (no pagination)
   */
  getAllCategories(): Observable<BlogCategory[]> {
    return this.api.get<BlogCategory[]>(`${this.ENDPOINTS.CATEGORIES}/all`);
  }

  /**
   * Get category by ID
   */
  getCategoryById(id: string): Observable<BlogCategory> {
    return this.api.get<BlogCategory>(`${this.ENDPOINTS.CATEGORIES}/${id}`);
  }

  /**
   * Create new category
   */
  createCategory(data: CreateBlogCategoryDto): Observable<BlogCategory> {
    return this.api.post<BlogCategory>(this.ENDPOINTS.CATEGORIES, data);
  }

  /**
   * Update category
   */
  updateCategory(id: string, data: UpdateBlogCategoryDto): Observable<BlogCategory> {
    return this.api.put<BlogCategory>(`${this.ENDPOINTS.CATEGORIES}/${id}`, data);
  }

  /**
   * Delete category
   */
  deleteCategory(id: string): Observable<any> {
    return this.api.delete<any>(`${this.ENDPOINTS.CATEGORIES}/${id}`);
  }
}
