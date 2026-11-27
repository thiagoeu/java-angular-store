import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StoreService } from '../../services/store.service';
import { Category, Product, StoreSettings } from '../../models/store.models';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="admin-panel">
      <h1>Painel Administrativo da Loja</h1>

      <div class="tabs">
        <button [class.active]="currentTab === 'products'" (click)="currentTab = 'products'">Produtos</button>
        <button [class.active]="currentTab === 'categories'" (click)="currentTab = 'categories'">Categorias</button>
        <button [class.active]="currentTab === 'settings'" (click)="currentTab = 'settings'">Configurações</button>
      </div>

      <!-- ABA: PRODUTOS -->
      <section *ngIf="currentTab === 'products'" class="tab-content">
        <div class="form-card">
          <h2>{{ editingProductId ? 'Editar Produto' : 'Novo Produto' }}</h2>
          <form (ngSubmit)="saveProduct()">
            <div class="form-row">
              <label>Nome:
                <input type="text" [(ngModel)]="prodForm.name" name="name" required />
              </label>
              <label>SKU (Código único):
                <input type="text" [(ngModel)]="prodForm.sku" name="sku" required />
              </label>
            </div>

            <div class="form-row">
              <label>Preço:
                <input type="number" step="0.01" [(ngModel)]="prodForm.price" name="price" required />
              </label>
              <label>Estoque:
                <input type="number" [(ngModel)]="prodForm.stockQuantity" name="stock" required />
              </label>
              <label>Categoria:
                <select [(ngModel)]="prodForm.categoryId" name="categoryId" required>
                  <option [ngValue]="null">Selecione uma categoria</option>
                  <option *ngFor="let c of categories()" [ngValue]="c.id">{{ c.name }}</option>
                </select>
              </label>
            </div>

            <div class="form-row">
              <label>URL da Imagem:
                <input type="url" [(ngModel)]="prodForm.imageUrl" name="imageUrl" placeholder="https://..." />
              </label>
              <label class="checkbox-label">
                <input type="checkbox" [(ngModel)]="prodForm.active" name="active" /> Produto Ativo na Vitrine
              </label>
            </div>

            <label>Descrição:
              <textarea [(ngModel)]="prodForm.description" name="description" rows="2"></textarea>
            </label>

            <!-- Atributos Chave/Valor Flexíveis -->
            <div class="attributes-builder">
              <h3>Atributos Personalizados (Chave / Valor)</h3>
              <p class="hint">Adicione especificações flexíveis ao negócio (ex: "Cor": "Azul", "Tamanho": "G", "Voltagem": "220V")</p>
              
              <div class="attr-entry" *ngFor="let item of attributePairs; let i = index">
                <input type="text" placeholder="Nome do atributo (chave)" [(ngModel)]="item.key" [name]="'key_' + i" />
                <input type="text" placeholder="Valor do atributo" [(ngModel)]="item.value" [name]="'val_' + i" />
                <button type="button" class="btn-danger" (click)="removeAttributePair(i)">Remover</button>
              </div>

              <button type="button" class="btn-secondary" (click)="addAttributePair()">+ Adicionar Atributo</button>
            </div>

            <div class="form-actions">
              <button type="submit" class="btn-primary">Salvar Produto</button>
              <button type="button" *ngIf="editingProductId" class="btn-secondary" (click)="resetProductForm()">Cancelar</button>
            </div>
          </form>
        </div>

        <div class="list-card">
          <h2>Produtos Cadastrados ({{ products().length }})</h2>
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>SKU</th>
                <th>Categoria</th>
                <th>Preço</th>
                <th>Estoque</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let p of products()">
                <td><strong>{{ p.name }}</strong></td>
                <td>{{ p.sku }}</td>
                <td>{{ p.categoryName }}</td>
                <td>R$ {{ p.price | number:'1.2-2' }}</td>
                <td>{{ p.stockQuantity }}</td>
                <td><span [class.badge-active]="p.active" [class.badge-inactive]="!p.active">{{ p.active ? 'Ativo' : 'Inativo' }}</span></td>
                <td>
                  <button type="button" class="btn-action btn-edit" (click)="editProduct(p)">Editar</button>
                  <button type="button" class="btn-action btn-delete" (click)="deleteProduct(p.id)">Excluir</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ABA: CATEGORIAS -->
      <section *ngIf="currentTab === 'categories'" class="tab-content">
        <div class="form-card">
          <h2>{{ editingCategoryId ? 'Editar Categoria' : 'Nova Categoria' }}</h2>
          <form (ngSubmit)="saveCategory()">
            <div class="form-row">
              <label>Nome:
                <input type="text" [(ngModel)]="catForm.name" name="catName" (input)="autoGenerateSlug()" required />
              </label>
              <label>Slug (identificador amigável):
                <input type="text" [(ngModel)]="catForm.slug" name="catSlug" required />
              </label>
            </div>
            <label>Descrição:
              <textarea [(ngModel)]="catForm.description" name="catDesc" rows="2"></textarea>
            </label>
            <div class="form-actions">
              <button type="submit" class="btn-primary">Salvar Categoria</button>
              <button type="button" *ngIf="editingCategoryId" class="btn-secondary" (click)="resetCategoryForm()">Cancelar</button>
            </div>
          </form>
        </div>

        <div class="list-card">
          <h2>Categorias Existentes</h2>
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Slug</th>
                <th>Descrição</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let c of categories()">
                <td><strong>{{ c.name }}</strong></td>
                <td>{{ c.slug }}</td>
                <td>{{ c.description }}</td>
                <td>
                  <button type="button" class="btn-action btn-edit" (click)="editCategory(c)">Editar</button>
                  <button type="button" class="btn-action btn-delete" (click)="deleteCategory(c.id)">Excluir</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ABA: CONFIGURAÇÕES -->
      <section *ngIf="currentTab === 'settings'" class="tab-content">
        <div class="form-card">
          <h2>Configurações Gerais da Loja</h2>
          <form (ngSubmit)="saveSettings()">
            <div class="form-row">
              <label>Nome da Loja:
                <input type="text" [(ngModel)]="settingsForm.storeName" name="storeName" required />
              </label>
              <label>Código da Moeda (ex: BRL, USD):
                <input type="text" maxlength="3" [(ngModel)]="settingsForm.currencyCode" name="currencyCode" required />
              </label>
              <label>Símbolo da Moeda (ex: R$, $):
                <input type="text" maxlength="5" [(ngModel)]="settingsForm.currencySymbol" name="currencySymbol" required />
              </label>
            </div>

            <!-- Identidade Visual e Cores da Marca -->
            <div class="form-row">
              <label>Cor Primária da Marca:
                <div class="color-picker-group">
                  <input type="color" [(ngModel)]="settingsForm.primaryColor" name="primaryColor" />
                  <input type="text" [(ngModel)]="settingsForm.primaryColor" name="primaryColorText" placeholder="#0284c7" maxlength="7" />
                </div>
              </label>
              <label>Cor de Destaque:
                <div class="color-picker-group">
                  <input type="color" [(ngModel)]="settingsForm.accentColor" name="accentColor" />
                  <input type="text" [(ngModel)]="settingsForm.accentColor" name="accentColorText" placeholder="#059669" maxlength="7" />
                </div>
              </label>
            </div>

            <div class="form-row">
              <label>URL do Logotipo/Ícone da Loja:
                <input type="url" [(ngModel)]="settingsForm.logoUrl" name="logoUrl" placeholder="https://exemplo.com/logo.png" />
              </label>
              <div class="logo-preview-box" *ngIf="settingsForm.logoUrl">
                <span class="preview-label">Pré-visualização do Logotipo:</span>
                <img [src]="settingsForm.logoUrl" alt="Preview Logo" />
              </div>
            </div>

            <label>Descrição da Loja (usada para SEO e Vitrine):
              <textarea [(ngModel)]="settingsForm.description" name="storeDesc" rows="3"></textarea>
            </label>
            <button type="submit" class="btn-primary">Salvar Configurações</button>
          </form>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .admin-panel { max-width: 1100px; margin: 0 auto; padding: 2rem 1rem; font-family: system-ui, sans-serif; }
    h1 { margin-bottom: 1.5rem; color: #0f172a; }
    .tabs { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; border-bottom: 2px solid #e2e8f0; padding-bottom: 0.5rem; }
    .tabs button { padding: 0.6rem 1.2rem; border: none; background: none; font-size: 1rem; font-weight: 500; cursor: pointer; color: #64748b; border-radius: 6px; }
    .tabs button.active { background: var(--primary, #0284c7); color: white; }
    .tab-content { display: flex; flex-direction: column; gap: 2rem; }
    .form-card, .list-card { background: white; padding: 1.5rem; border: 1px solid #e2e8f0; border-radius: 10px; }
    h2 { margin: 0 0 1rem; font-size: 1.3rem; color: #1e293b; }
    .form-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 1rem; }
    label { display: flex; flex-direction: column; font-size: 0.9rem; font-weight: 500; color: #334155; margin-bottom: 0.8rem; }
    .checkbox-label { flex-direction: row; align-items: center; gap: 0.5rem; margin-top: 1.8rem; cursor: pointer; }
    input[type="text"], input[type="number"], input[type="url"], select, textarea { padding: 0.6rem; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.95rem; margin-top: 0.3rem; }
    
    .color-picker-group { display: flex; align-items: center; gap: 0.5rem; margin-top: 0.3rem; }
    .color-picker-group input[type="color"] { width: 44px; height: 38px; padding: 0.2rem; border: 1px solid #cbd5e1; border-radius: 6px; cursor: pointer; margin: 0; }
    .color-picker-group input[type="text"] { flex: 1; margin: 0; }
    
    .logo-preview-box { display: flex; flex-direction: column; gap: 0.3rem; }
    .preview-label { font-size: 0.85rem; color: #64748b; font-weight: 500; }
    .logo-preview-box img { max-height: 44px; max-width: 140px; object-fit: contain; background: #f8fafc; padding: 0.3rem; border: 1px dashed #cbd5e1; border-radius: 6px; }

    .attributes-builder { background: #f8fafc; padding: 1rem; border-radius: 8px; margin: 1rem 0; border: 1px dashed #cbd5e1; }
    .attributes-builder h3 { margin: 0 0 0.3rem; font-size: 1rem; color: #1e293b; }
    .hint { margin: 0 0 0.8rem; font-size: 0.8rem; color: #64748b; }
    .attr-entry { display: flex; gap: 0.5rem; margin-bottom: 0.5rem; }
    .attr-entry input { margin: 0; flex: 1; }
    .form-actions { display: flex; gap: 0.8rem; margin-top: 1rem; }
    .btn-primary { background: var(--primary, #0284c7); color: white; border: none; padding: 0.6rem 1.2rem; border-radius: 6px; cursor: pointer; font-weight: 500; }
    .btn-secondary { background: #e2e8f0; color: #334155; border: none; padding: 0.6rem 1.2rem; border-radius: 6px; cursor: pointer; }
    .btn-danger { background: #dc2626; color: white; border: none; padding: 0.4rem 0.8rem; border-radius: 6px; cursor: pointer; }
    
    .btn-action { padding: 0.45rem 0.9rem; font-size: 0.85rem; font-weight: 600; border: none; border-radius: 5px; cursor: pointer; display: inline-block; }
    .btn-edit { background-color: var(--primary, #0284c7) !important; color: #ffffff !important; margin-right: 0.5rem; }
    .btn-delete { background-color: #dc2626 !important; color: #ffffff !important; }
    .btn-action:hover { opacity: 0.9; }

    table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
    th, td { text-align: left; padding: 0.75rem; border-bottom: 1px solid #f1f5f9; font-size: 0.9rem; }
    th { background: #f8fafc; color: #475569; }
    .badge-active { background: #dcfce7; color: #166534; padding: 0.2rem 0.5rem; border-radius: 4px; font-size: 0.8rem; font-weight: 600; }
    .badge-inactive { background: #fee2e2; color: #991b1b; padding: 0.2rem 0.5rem; border-radius: 4px; font-size: 0.8rem; font-weight: 600; }
  `]
})
export class AdminComponent implements OnInit {
  private readonly storeService = inject(StoreService);

  currentTab: 'products' | 'categories' | 'settings' = 'products';
  categories = signal<Category[]>([]);
  products = signal<Product[]>([]);

  // Formulário Produto
  editingProductId: number | null = null;
  prodForm = {
    name: '',
    sku: '',
    price: 0,
    stockQuantity: 10,
    categoryId: null as number | null,
    imageUrl: '',
    active: true,
    description: ''
  };
  attributePairs: { key: string; value: string }[] = [];

  // Formulário Categoria
  editingCategoryId: number | null = null;
  catForm = { name: '', slug: '', description: '' };

  // Formulário Configurações
  settingsForm = {
    storeName: '',
    description: '',
    currencyCode: 'BRL',
    currencySymbol: 'R$',
    primaryColor: '#0284c7',
    accentColor: '#059669',
    logoUrl: ''
  };

  ngOnInit(): void {
    this.refreshData();
    this.storeService.getSettings().subscribe(s => {
      this.settingsForm = {
        storeName: s.storeName,
        description: s.description,
        currencyCode: s.currencyCode,
        currencySymbol: s.currencySymbol,
        primaryColor: s.primaryColor || '#0284c7',
        accentColor: s.accentColor || '#059669',
        logoUrl: s.logoUrl || ''
      };
    });
  }

  refreshData(): void {
    this.storeService.getCategories().subscribe(c => this.categories.set(c));
    this.storeService.getProducts().subscribe(p => this.products.set(p));
  }

  // --- Produtos ---
  addAttributePair(): void {
    this.attributePairs.push({ key: '', value: '' });
  }

  removeAttributePair(index: number): void {
    this.attributePairs.splice(index, 1);
  }

  saveProduct(): void {
    const attributes: Record<string, string> = {};
    for (const pair of this.attributePairs) {
      if (pair.key.trim()) {
        attributes[pair.key.trim()] = pair.value.trim();
      }
    }

    const payload = { ...this.prodForm, attributes };

    if (this.editingProductId) {
      this.storeService.updateProduct(this.editingProductId, payload).subscribe(() => {
        this.resetProductForm();
        this.refreshData();
      });
    } else {
      this.storeService.createProduct(payload).subscribe(() => {
        this.resetProductForm();
        this.refreshData();
      });
    }
  }

  editProduct(p: Product): void {
    this.editingProductId = p.id;
    this.prodForm = {
      name: p.name,
      sku: p.sku,
      price: p.price,
      stockQuantity: p.stockQuantity,
      categoryId: p.categoryId,
      imageUrl: p.imageUrl,
      active: p.active,
      description: p.description
    };
    this.attributePairs = Object.entries(p.attributes || {}).map(([key, value]) => ({ key, value }));
  }

  deleteProduct(id: number): void {
    if (confirm('Deseja realmente remover este produto?')) {
      this.storeService.deleteProduct(id).subscribe(() => this.refreshData());
    }
  }

  resetProductForm(): void {
    this.editingProductId = null;
    this.prodForm = { name: '', sku: '', price: 0, stockQuantity: 10, categoryId: null, imageUrl: '', active: true, description: '' };
    this.attributePairs = [];
  }

  // --- Categorias ---
  autoGenerateSlug(): void {
    if (!this.editingCategoryId) {
      this.catForm.slug = this.catForm.name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');
    }
  }

  saveCategory(): void {
    if (this.editingCategoryId) {
      this.storeService.updateCategory(this.editingCategoryId, this.catForm).subscribe(() => {
        this.resetCategoryForm();
        this.refreshData();
      });
    } else {
      this.storeService.createCategory(this.catForm).subscribe(() => {
        this.resetCategoryForm();
        this.refreshData();
      });
    }
  }

  editCategory(c: Category): void {
    this.editingCategoryId = c.id;
    this.catForm = { name: c.name, slug: c.slug, description: c.description };
  }

  deleteCategory(id: number): void {
    if (confirm('Deseja realmente excluir esta categoria?')) {
      this.storeService.deleteCategory(id).subscribe({
        next: () => this.refreshData(),
        error: (err) => alert(err?.error?.detail || 'Erro ao excluir categoria.')
      });
    }
  }

  resetCategoryForm(): void {
    this.editingCategoryId = null;
    this.catForm = { name: '', slug: '', description: '' };
  }

  // --- Configurações ---
  saveSettings(): void {
    this.storeService.updateSettings(this.settingsForm).subscribe({
      next: (updated) => {
        // Atualiza variáveis CSS em tempo real
        document.documentElement.style.setProperty('--primary-color', updated.primaryColor);
        document.documentElement.style.setProperty('--primary', updated.primaryColor);
        document.documentElement.style.setProperty('--accent-color', updated.accentColor);
        document.documentElement.style.setProperty('--accent', updated.accentColor);
        alert('Configurações salvas com sucesso!');
      },
      error: (err) => {
        alert(err?.error?.detail || 'Erro ao salvar configurações.');
      }
    });
  }
}
