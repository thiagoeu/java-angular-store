import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StoreService } from '../../services/store.service';
import { SeoService } from '../../services/seo.service';
import { Product, StoreSettings } from '../../models/store.models';
import { UI_TEXTS } from '../../constants/ui-texts';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss'
})
export class ProductDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly storeService = inject(StoreService);
  private readonly seoService = inject(SeoService);

  readonly texts = UI_TEXTS;

  product = signal<Product | null>(null);
  settings = signal<StoreSettings | null>(null);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.storeService.getSettings().subscribe(s => this.settings.set(s));
    this.storeService.getProductById(id).subscribe({
      next: p => {
        this.product.set(p);
        const storeTitle = this.settings()?.storeName ? ` | ${this.settings()?.storeName}` : '';
        this.seoService.updatePageMeta({
          title: `${p.name}${storeTitle}`,
          description: p.description,
          imageUrl: p.imageUrl
        });
      },
      error: () => this.product.set(null)
    });
  }

  hasAttributes(): boolean {
    const attrs = this.product()?.attributes;
    return !!attrs && Object.keys(attrs).length > 0;
  }

  getAttributesList(): [string, string][] {
    const attrs = this.product()?.attributes;
    return attrs ? Object.entries(attrs) : [];
  }
}
