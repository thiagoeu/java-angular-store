import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { StoreService } from '../../services/store.service';
import { SeoService } from '../../services/seo.service';
import { Category, Product, StoreSettings } from '../../models/store.models';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="storefront">
      <header class="hero">
        <h1>{{ settings()?.storeName || 'Loja Virtual' }}</h1>
        <p>{{ settings()?.description || 'Encontre os melhores produtos para você' }}</p>
      </header>

      <section class="filters">
        <input 
          type="text" 
          placeholder="Buscar produto por nome..." 
          [(ngModel)]="searchQuery" 
          (input)="applyFilters()"
          class="search-input"
        />

        <div class="category-chips">
          <button 
            [class.active]="selectedCategoryId() === null" 
            (click)="selectCategory(null)">
            Todos
          </button>
          <button 
            *ngFor="let cat of categories()" 
            [class.active]="selectedCategoryId() === cat.id"
            (click)="selectCategory(cat.id)">
            {{ cat.name }}
          </button>
        </div>
      </section>

      <section class="catalog-grid" *ngIf="products().length > 0; else noProducts">
        <div class="product-card" *ngFor="let prod of products()">
          <div class="image-box">
            <img [src]="prod.imageUrl || 'https://via.placeholder.com/300x200?text=Sem+Imagem'" [alt]="prod.name" />
          </div>
          <div class="card-content">
            <span class="category-badge">{{ prod.categoryName }}</span>
            <h3>{{ prod.name }}</h3>
            <p class="price">{{ settings()?.currencySymbol || 'R$' }} {{ prod.price | number:'1.2-2' }}</p>
            <p class="stock" [class.out]="prod.stockQuantity <= 0">
              {{ prod.stockQuantity > 0 ? (prod.stockQuantity + ' em estoque') : 'Esgotado' }}
            </p>
            <a [routerLink]="['/products', prod.id]" class="view-btn">Ver Detalhes</a>
          </div>
        </div>
      </section>

      <ng-template #noProducts>
        <div class="empty-state">
          <p>Nenhum produto encontrado nesta busca.</p>
        </div>
      </ng-template>
    </div>
  `,
  styles: [`
    .storefront { max-width: 1200px; margin: 0 auto; padding: 1.5rem; font-family: system-ui, sans-serif; }
    .hero {
      text-align: center;
      margin-bottom: 2rem;
      padding: 2.5rem 1.5rem;
      background: var(--card-bg, #ffffff);
      border-radius: 12px;
      border: 1px solid var(--card-border, #e2e8f0);
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
      transition: background 0.25s ease, border-color 0.25s ease;
    }
    .hero h1 { margin: 0 0 0.5rem; font-size: 2.2rem; color: var(--text-color, #0f172a); }
    .hero p { margin: 0; color: var(--muted-text, #64748b); font-size: 1.1rem; }
    .filters { display: flex; flex-direction: column; gap: 1rem; margin-bottom: 2rem; }
    .search-input {
      padding: 0.8rem 1rem;
      border: 1px solid var(--card-border, #cbd5e1);
      border-radius: 8px;
      font-size: 1rem;
      width: 100%;
      box-sizing: border-box;
      background: var(--card-bg, #ffffff);
      color: var(--text-color, #1e293b);
    }
    .search-input:focus { outline: 2px solid var(--primary, #0284c7); }
    .category-chips { display: flex; gap: 0.5rem; flex-wrap: wrap; }
    .category-chips button {
      padding: 0.5rem 1rem;
      border: 1px solid var(--card-border, #cbd5e1);
      border-radius: 20px;
      background: var(--card-bg, #ffffff);
      color: var(--text-color, #1e293b);
      cursor: pointer;
      font-size: 0.9rem;
      transition: all 0.2s;
    }
    .category-chips button.active {
      background: var(--primary, #0284c7);
      color: white;
      border-color: var(--primary, #0284c7);
    }
    .catalog-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 1.5rem; }
    .product-card {
      border: 1px solid var(--card-border, #e2e8f0);
      border-radius: 12px;
      overflow: hidden;
      background: var(--card-bg, #ffffff);
      display: flex;
      flex-direction: column;
      transition: transform 0.2s, box-shadow 0.2s, background 0.25s, border-color 0.25s;
    }
    .product-card:hover { transform: translateY(-4px); box-shadow: 0 10px 15px -3px rgba(0,0,0,0.1); }
    .image-box img { width: 100%; height: 180px; object-fit: cover; }
    .card-content { padding: 1rem; display: flex; flex-direction: column; flex-grow: 1; }
    .category-badge { font-size: 0.75rem; color: var(--primary, #0284c7); font-weight: 600; text-transform: uppercase; margin-bottom: 0.25rem; }
    .card-content h3 { margin: 0 0 0.5rem; font-size: 1.2rem; color: var(--text-color, #0f172a); }
    .price { font-size: 1.3rem; font-weight: bold; color: var(--accent, #059669); margin: 0 0 0.25rem; }
    .stock { font-size: 0.85rem; color: var(--muted-text, #64748b); margin: 0 0 1rem; }
    .stock.out { color: #dc2626; }
    .view-btn {
      margin-top: auto;
      text-align: center;
      background: var(--primary, #0284c7);
      color: white;
      padding: 0.6rem;
      border-radius: 6px;
      text-decoration: none;
      font-weight: 500;
      transition: opacity 0.2s;
    }
    .view-btn:hover { opacity: 0.9; }
    .empty-state { text-align: center; padding: 3rem; color: var(--muted-text, #64748b); font-size: 1.1rem; }
  `]
})
export class HomeComponent implements OnInit {
  private readonly storeService = inject(StoreService);
  private readonly seoService = inject(SeoService);

  settings = signal<StoreSettings | null>(null);
  categories = signal<Category[]>([]);
  allProducts: Product[] = [];
  products = signal<Product[]>([]);
  selectedCategoryId = signal<number | null>(null);
  searchQuery = '';

  ngOnInit(): void {
    this.storeService.getSettings().subscribe(s => {
      this.settings.set(s);
      this.seoService.updatePageMeta({
        title: s.storeName ? `${s.storeName} - Vitrine` : 'Loja Virtual',
        description: s.description,
        imageUrl: s.logoUrl
      });
    });
    this.storeService.getCategories().subscribe(c => this.categories.set(c));
    this.loadProducts();
  }

  loadProducts(): void {
    this.storeService.getActiveProducts().subscribe(prods => {
      this.allProducts = prods;
      this.applyFilters();
    });
  }

  selectCategory(catId: number | null): void {
    this.selectedCategoryId.set(catId);
    this.applyFilters();
  }

  applyFilters(): void {
    let filtered = this.allProducts;
    const catId = this.selectedCategoryId();
    if (catId !== null) {
      filtered = filtered.filter(p => p.categoryId === catId);
    }
    if (this.searchQuery.trim()) {
      const q = this.searchQuery.toLowerCase();
      filtered = filtered.filter(p => p.name.toLowerCase().includes(q) || p.description?.toLowerCase().includes(q));
    }
    this.products.set(filtered);
  }
}
