import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreSettings, StoreSettingsRequest, Category, Product } from '../models/store.models';

@Injectable({ providedIn: 'root' })
export class StoreService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = '/api/v1';

  getSettings(): Observable<StoreSettings> {
    return this.http.get<StoreSettings>(`${this.baseUrl}/store-settings`);
  }

  updateSettings(data: Partial<StoreSettings> | StoreSettingsRequest): Observable<StoreSettings> {
    return this.http.put<StoreSettings>(`${this.baseUrl}/store-settings`, data);
  }

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.baseUrl}/categories`);
  }

  createCategory(data: Partial<Category>): Observable<Category> {
    return this.http.post<Category>(`${this.baseUrl}/categories`, data);
  }

  updateCategory(id: number, data: Partial<Category>): Observable<Category> {
    return this.http.put<Category>(`${this.baseUrl}/categories/${id}`, data);
  }

  deleteCategory(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/categories/${id}`);
  }

  getProducts(params?: { categoryId?: number; active?: boolean; search?: string }): Observable<Product[]> {
    let query: Record<string, string> = {};
    if (params?.categoryId) query['categoryId'] = String(params.categoryId);
    if (params?.active !== undefined) query['active'] = String(params.active);
    if (params?.search) query['search'] = params.search;
    return this.http.get<Product[]>(`${this.baseUrl}/products`, { params: query });
  }

  getActiveProducts(): Observable<Product[]> {
    return this.getProducts({ active: true });
  }

  getAllProducts(): Observable<Product[]> {
    return this.getProducts();
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.baseUrl}/products/${id}`);
  }

  createProduct(data: any): Observable<Product> {
    return this.http.post<Product>(`${this.baseUrl}/products`, data);
  }

  updateProduct(id: number, data: any): Observable<Product> {
    return this.http.put<Product>(`${this.baseUrl}/products/${id}`, data);
  }

  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/products/${id}`);
  }
}
