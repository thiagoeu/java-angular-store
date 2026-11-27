import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { StoreService } from '../../services/store.service';
import { SeoService } from '../../services/seo.service';
import { Product, StoreSettings } from '../../models/store.models';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="detail-container" *ngIf="product(); else notFound">
      <a routerLink="/" class="back-link">&larr; Voltar para a vitrine</a>

      <div class="product-layout">
        <div class="image-area">
          <img [src]="product()?.imageUrl || 'https://via.placeholder.com/500x400?text=Sem+Imagem'" [alt]="product()?.name" />
        </div>

        <div class="info-area">
          <span class="category-name">{{ product()?.categoryName }}</span>
          <h1>{{ product()?.name }}</h1>
          <p class="sku">Código (SKU): <strong>{{ product()?.sku }}</strong></p>
          <div class="price">{{ settings()?.currencySymbol || 'R$' }} {{ product()?.price | number:'1.2-2' }}</div>
          <p class="stock-status" [class.out]="(product()?.stockQuantity || 0) <= 0">
            {{ (product()?.stockQuantity || 0) > 0 ? ('Em estoque: ' + product()?.stockQuantity + ' unidades') : 'Item esgotado' }}
          </p>

          <div class="description-section">
            <h3>Descrição</h3>
            <p>{{ product()?.description || 'Nenhuma descrição fornecida.' }}</p>
          </div>

          <div class="attributes-section" *ngIf="hasAttributes()">
            <h3>Especificações e Atributos</h3>
            <div class="attribute-list">
              <div class="attr-row" *ngFor="let item of attributeEntries()">
                <span class="attr-key">{{ item.key }}</span>
                <span class="attr-val">{{ item.value }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <ng-template #notFound>
      <div class="not-found">
        <h2>Produto não encontrado</h2>
        <p>O produto solicitado não existe ou foi removido do catálogo.</p>
        <a routerLink="/" class="back-link">Voltar para a página inicial</a>
      </div>
    </ng-template>
  `,
  styles: [`
    .detail-container { max-width: 1000px; margin: 0 auto; padding: 2rem 1.5rem; font-family: system-ui, sans-serif; }
    .back-link { display: inline-block; margin-bottom: 1.5rem; color: var(--primary, #0284c7); text-decoration: none; font-weight: 500; }
    .product-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 2.5rem; background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 2rem; }
    @media (max-width: 768px) { .product-layout { grid-template-columns: 1fr; } }
    .image-area img { width: 100%; border-radius: 8px; object-fit: cover; max-height: 420px; }
    .category-name { font-size: 0.85rem; color: var(--primary, #0284c7); text-transform: uppercase; font-weight: 600; }
    h1 { margin: 0.3rem 0; font-size: 2rem; color: #0f172a; }
    .sku { color: #64748b; font-size: 0.9rem; margin-bottom: 1rem; }
    .price { font-size: 2rem; font-weight: bold; color: var(--accent, #059669); margin-bottom: 0.5rem; }
    .stock-status { font-size: 0.95rem; color: var(--primary, #0284c7); font-weight: 500; margin-bottom: 1.5rem; }
    .stock-status.out { color: #dc2626; }
    .description-section h3, .attributes-section h3 { margin: 1rem 0 0.5rem; font-size: 1.1rem; color: #1e293b; border-bottom: 1px solid #e2e8f0; padding-bottom: 0.3rem; }
    .attribute-list { display: flex; flex-direction: column; gap: 0.5rem; margin-top: 0.5rem; }
    .attr-row { display: flex; justify-content: space-between; padding: 0.4rem 0.6rem; background: #f8fafc; border-radius: 4px; font-size: 0.9rem; }
    .attr-key { font-weight: 600; color: #475569; text-transform: capitalize; }
    .attr-val { color: #0f172a; }
    .not-found { text-align: center; padding: 4rem 1rem; font-family: system-ui, sans-serif; }
  `]
})
export class ProductDetailComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly storeService = inject(StoreService);
  private readonly seoService = inject(SeoService);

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

  attributeEntries(): { key: string; value: string }[] {
    const attrs = this.product()?.attributes || {};
    return Object.entries(attrs).map(([key, value]) => ({ key, value }));
  }
}
