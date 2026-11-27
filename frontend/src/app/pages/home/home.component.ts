import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { StoreService } from '../../services/store.service';
import { SeoService } from '../../services/seo.service';
import { Category, Product, StoreSettings } from '../../models/store.models';
import { UI_TEXTS } from '../../constants/ui-texts';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  private readonly storeService = inject(StoreService);
  private readonly seoService = inject(SeoService);

  readonly texts = UI_TEXTS;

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
        title: s.storeName ? `${s.storeName} - Vitrine` : this.texts.storefront.defaultTitle,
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
