import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StoreService } from '../../services/store.service';
import { Category, Product, StoreSettings, StoreSettingsRequest, THEME_PRESETS, ThemePreset } from '../../models/store.models';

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
        <button [class.active]="currentTab === 'settings'" (click)="currentTab = 'settings'">Configurações & Tema</button>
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
                <td><code>{{ p.sku }}</code></td>
                <td>{{ p.categoryName }}</td>
                <td>{{ settings()?.currencySymbol || 'R$' }} {{ p.price | number:'1.2-2' }}</td>
                <td>{{ p.stockQuantity }}</td>
                <td>
                  <span class="badge" [class.badge-active]="p.active" [class.badge-inactive]="!p.active">
                    {{ p.active ? 'Ativo' : 'Inativo' }}
                  </span>
                </td>
                <td class="action-cell">
                  <button type="button" class="btn-action btn-edit" (click)="editProduct(p)">Editar</button>
                  <button type="button" class="btn-action btn-delete" (click)="deleteProduct(p.id)">Excluir</button>
                </td>
              </tr>
              <tr *ngIf="products().length === 0">
                <td colspan="7" class="empty-cell">Nenhum produto cadastrado no catálogo.</td>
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
              <label>Nome da Categoria:
                <input type="text" [(ngModel)]="catForm.name" name="name" (input)="autoGenerateSlug()" required />
              </label>
              <label>Slug (Identificador na URL):
                <input type="text" [(ngModel)]="catForm.slug" name="slug" required />
              </label>
            </div>
            <label>Descrição:
              <textarea [(ngModel)]="catForm.description" name="description" rows="2"></textarea>
            </label>
            <div class="form-actions">
              <button type="submit" class="btn-primary">Salvar Categoria</button>
              <button type="button" *ngIf="editingCategoryId" class="btn-secondary" (click)="resetCategoryForm()">Cancelar</button>
            </div>
          </form>
        </div>

        <div class="list-card">
          <h2>Categorias Cadastradas ({{ categories().length }})</h2>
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
                <td><code>{{ c.slug }}</code></td>
                <td>{{ c.description || '—' }}</td>
                <td class="action-cell">
                  <button type="button" class="btn-action btn-edit" (click)="editCategory(c)">Editar</button>
                  <button type="button" class="btn-action btn-delete" (click)="deleteCategory(c.id)">Excluir</button>
                </td>
              </tr>
              <tr *ngIf="categories().length === 0">
                <td colspan="4" class="empty-cell">Nenhuma categoria cadastrada.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <!-- ABA: CONFIGURAÇÕES & TEMA -->
      <section *ngIf="currentTab === 'settings'" class="tab-content">
        <div class="form-card">
          <h2>Configurações Gerais e Identidade da Loja</h2>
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
              <textarea [(ngModel)]="settingsForm.description" name="storeDesc" rows="2"></textarea>
            </label>

            <!-- SELEÇÃO DE TEMAS PRÉ-DEFINIDOS -->
            <div class="theme-preset-section">
              <h3>Esquemas de Cores Pré-definidos</h3>
              <p class="hint">Clique em um dos padrões prontos para aplicar uma combinação harmoniosa em todo o site:</p>
              
              <div class="preset-cards">
                <button 
                  type="button" 
                  *ngFor="let preset of themePresets" 
                  class="preset-card" 
                  [class.active]="settingsForm.themePreset === preset.id"
                  (click)="applyThemePreset(preset)">
                  <div class="preset-colors">
                    <span class="color-dot" [style.background]="preset.headerBgColor" title="Cabeçalho"></span>
                    <span class="color-dot" [style.background]="preset.primaryColor" title="Primária"></span>
                    <span class="color-dot" [style.background]="preset.accentColor" title="Destaque"></span>
                    <span class="color-dot" [style.background]="preset.pageBgColor" title="Fundo da Página"></span>
                  </div>
                  <strong class="preset-title">{{ preset.name }}</strong>
                  <small class="preset-desc">{{ preset.description }}</small>
                </button>
              </div>
            </div>

            <!-- PERSONALIZAÇÃO DETALHADA / GRANULAR -->
            <div class="custom-colors-section">
              <div class="section-header">
                <h3>Personalização Detalhada da Paleta</h3>
                <span class="badge" [class.badge-active]="settingsForm.themePreset !== 'custom'" [class.badge-custom]="settingsForm.themePreset === 'custom'">
                  {{ settingsForm.themePreset === 'custom' ? 'Modo Personalizado Ativo' : 'Baseado em Preset' }}
                </span>
              </div>
              <p class="hint">Você pode refinar cada cor estrutural. O preview é aplicado em tempo real no site:</p>
              
              <div class="form-row">
                <label>Cor de Fundo do Cabeçalho (Navbar):
                  <div class="color-picker-group">
                    <input type="color" [(ngModel)]="settingsForm.headerBgColor" (change)="onCustomColorChange()" name="headerBgColor" />
                    <input type="text" [(ngModel)]="settingsForm.headerBgColor" (input)="onCustomColorChange()" name="headerBgColorText" maxlength="7" />
                  </div>
                </label>
                <label>Cor do Texto e Links do Cabeçalho:
                  <div class="color-picker-group">
                    <input type="color" [(ngModel)]="settingsForm.headerTextColor" (change)="onCustomColorChange()" name="headerTextColor" />
                    <input type="text" [(ngModel)]="settingsForm.headerTextColor" (input)="onCustomColorChange()" name="headerTextColorText" maxlength="7" />
                  </div>
                </label>
              </div>

              <div class="form-row">
                <label>Cor de Fundo da Página:
                  <div class="color-picker-group">
                    <input type="color" [(ngModel)]="settingsForm.pageBgColor" (change)="onCustomColorChange()" name="pageBgColor" />
                    <input type="text" [(ngModel)]="settingsForm.pageBgColor" (input)="onCustomColorChange()" name="pageBgColorText" maxlength="7" />
                  </div>
                </label>
                <label>Cor Principal dos Textos:
                  <div class="color-picker-group">
                    <input type="color" [(ngModel)]="settingsForm.textColor" (change)="onCustomColorChange()" name="textColor" />
                    <input type="text" [(ngModel)]="settingsForm.textColor" (input)="onCustomColorChange()" name="textColorText" maxlength="7" />
                  </div>
                </label>
              </div>

              <div class="form-row">
                <label>Cor Primária (Botões e Links Ativos):
                  <div class="color-picker-group">
                    <input type="color" [(ngModel)]="settingsForm.primaryColor" (change)="onCustomColorChange()" name="primaryColor" />
                    <input type="text" [(ngModel)]="settingsForm.primaryColor" (input)="onCustomColorChange()" name="primaryColorText" maxlength="7" />
                  </div>
                </label>
                <label>Cor de Destaque (Preços e Badges):
                  <div class="color-picker-group">
                    <input type="color" [(ngModel)]="settingsForm.accentColor" (change)="onCustomColorChange()" name="accentColor" />
                    <input type="text" [(ngModel)]="settingsForm.accentColor" (input)="onCustomColorChange()" name="accentColorText" maxlength="7" />
                  </div>
                </label>
              </div>

              <div class="form-row">
                <label>Cor de Fundo do Rodapé:
                  <div class="color-picker-group">
                    <input type="color" [(ngModel)]="settingsForm.footerBgColor" (change)="onCustomColorChange()" name="footerBgColor" />
                    <input type="text" [(ngModel)]="settingsForm.footerBgColor" (input)="onCustomColorChange()" name="footerBgColorText" maxlength="7" />
                  </div>
                </label>
                <label>Cor do Texto do Rodapé:
                  <div class="color-picker-group">
                    <input type="color" [(ngModel)]="settingsForm.footerTextColor" (change)="onCustomColorChange()" name="footerTextColor" />
                    <input type="text" [(ngModel)]="settingsForm.footerTextColor" (input)="onCustomColorChange()" name="footerTextColorText" maxlength="7" />
                  </div>
                </label>
              </div>
            </div>

            <div class="form-actions">
              <button type="submit" class="btn-primary">Salvar Todas as Configurações</button>
            </div>
          </form>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .admin-panel { max-width: 1100px; margin: 0 auto; padding: 2rem 1rem; font-family: system-ui, sans-serif; }
    h1 { margin-bottom: 1.5rem; color: var(--text-color, #0f172a); }
    .tabs { display: flex; gap: 0.5rem; margin-bottom: 1.5rem; border-bottom: 2px solid var(--card-border, #e2e8f0); padding-bottom: 0.5rem; }
    .tabs button { padding: 0.6rem 1.2rem; border: none; background: none; font-size: 1rem; font-weight: 500; cursor: pointer; color: var(--muted-text, #64748b); border-radius: 6px; transition: all 0.2s; }
    .tabs button.active { background: var(--primary, #0284c7); color: white; }
    .tab-content { display: flex; flex-direction: column; gap: 2rem; }
    .form-card, .list-card {
      background: var(--card-bg, white);
      padding: 1.5rem;
      border: 1px solid var(--card-border, #e2e8f0);
      border-radius: 10px;
      color: var(--text-color, #1e293b);
      box-shadow: 0 4px 6px -1px rgba(0,0,0,0.05);
      transition: background 0.25s ease, border-color 0.25s ease;
    }
    h2 { margin: 0 0 1rem; font-size: 1.3rem; color: var(--text-color, #1e293b); }
    .form-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 1rem; margin-bottom: 1rem; }
    label { display: flex; flex-direction: column; font-size: 0.9rem; font-weight: 500; color: var(--text-color, #334155); margin-bottom: 0.8rem; }
    .checkbox-label { flex-direction: row; align-items: center; gap: 0.5rem; margin-top: 1.8rem; cursor: pointer; }
    input[type="text"], input[type="number"], input[type="url"], select, textarea {
      padding: 0.6rem;
      border: 1px solid var(--card-border, #cbd5e1);
      border-radius: 6px;
      font-size: 0.95rem;
      margin-top: 0.3rem;
      background: var(--card-bg, white);
      color: var(--text-color, #1e293b);
    }
    input:focus, textarea:focus, select:focus { outline: 2px solid var(--primary, #0284c7); }
    
    .theme-preset-section {
      background: var(--page-bg, #f8fafc);
      padding: 1.2rem;
      border-radius: 8px;
      margin: 1.5rem 0;
      border: 1px solid var(--card-border, #e2e8f0);
    }
    .theme-preset-section h3 { margin: 0 0 0.3rem; font-size: 1.1rem; color: var(--text-color, #1e293b); }
    .preset-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 1rem; margin-top: 1rem; }
    .preset-card {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 0.5rem;
      padding: 1rem;
      border-radius: 8px;
      border: 2px solid var(--card-border, #cbd5e1);
      background: var(--card-bg, white);
      cursor: pointer;
      text-align: left;
      transition: all 0.2s ease;
    }
    .preset-card:hover { border-color: var(--primary, #0284c7); transform: translateY(-2px); }
    .preset-card.active { border-color: var(--primary, #0284c7); box-shadow: 0 0 0 2px var(--primary, #0284c7); }
    .preset-colors { display: flex; gap: 0.4rem; }
    .color-dot { width: 22px; height: 22px; border-radius: 50%; border: 1px solid rgba(0,0,0,0.2); }
    .preset-title { font-size: 0.95rem; color: var(--text-color, #0f172a); }
    .preset-desc { font-size: 0.8rem; color: var(--muted-text, #64748b); }

    .custom-colors-section {
      background: var(--page-bg, #f8fafc);
      padding: 1.2rem;
      border-radius: 8px;
      margin: 1.5rem 0;
      border: 1px solid var(--card-border, #e2e8f0);
    }
    .section-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.3rem; }
    .section-header h3 { margin: 0; font-size: 1.1rem; color: var(--text-color, #1e293b); }
    .badge-custom { background: #f59e0b; color: white; }

    .color-picker-group { display: flex; align-items: center; gap: 0.5rem; margin-top: 0.3rem; }
    .color-picker-group input[type="color"] { width: 44px; height: 38px; padding: 0.2rem; border: 1px solid var(--card-border, #cbd5e1); border-radius: 6px; cursor: pointer; margin: 0; }
    .color-picker-group input[type="text"] { flex: 1; margin: 0; }
    
    .logo-preview-box { display: flex; flex-direction: column; gap: 0.3rem; }
    .preview-label { font-size: 0.85rem; color: var(--muted-text, #64748b); font-weight: 500; }
    .logo-preview-box img { max-height: 44px; max-width: 140px; object-fit: contain; background: var(--card-bg, #f8fafc); padding: 0.3rem; border: 1px dashed var(--card-border, #cbd5e1); border-radius: 6px; }

    .attributes-builder { background: var(--page-bg, #f8fafc); padding: 1rem; border-radius: 8px; margin: 1rem 0; border: 1px dashed var(--card-border, #cbd5e1); }
    .attributes-builder h3 { margin: 0 0 0.3rem; font-size: 1rem; color: var(--text-color, #1e293b); }
    .hint { margin: 0 0 0.8rem; font-size: 0.82rem; color: var(--muted-text, #64748b); }
    .attr-entry { display: flex; gap: 0.5rem; margin-bottom: 0.5rem; }
    .attr-entry input { margin: 0; flex: 1; }
    .form-actions { display: flex; gap: 0.8rem; margin-top: 1rem; }
    .btn-primary { background: var(--primary, #0284c7); color: white; border: none; padding: 0.65rem 1.4rem; border-radius: 6px; cursor: pointer; font-weight: 500; }
    .btn-secondary { background: var(--card-border, #e2e8f0); color: var(--text-color, #334155); border: none; padding: 0.65rem 1.4rem; border-radius: 6px; cursor: pointer; }
    .btn-danger { background: #dc2626; color: white; border: none; padding: 0.4rem 0.8rem; border-radius: 6px; cursor: pointer; }
    
    .btn-action { padding: 0.45rem 0.9rem; font-size: 0.85rem; font-weight: 600; border: none; border-radius: 5px; cursor: pointer; display: inline-block; }
    .btn-edit { background-color: var(--primary, #0284c7) !important; color: #ffffff !important; margin-right: 0.5rem; }
    .btn-delete { background-color: #dc2626 !important; color: #ffffff !important; }
    .btn-edit:hover, .btn-delete:hover { opacity: 0.9; }

    table { width: 100%; border-collapse: collapse; margin-top: 1rem; }
    th, td { text-align: left; padding: 0.8rem; border-bottom: 1px solid var(--card-border, #e2e8f0); font-size: 0.9rem; }
    th { color: var(--muted-text, #64748b); font-weight: 600; }
    .badge { padding: 0.2rem 0.6rem; border-radius: 12px; font-size: 0.75rem; font-weight: 600; }
    .badge-active { background: #dcfce7; color: #15803d; }
    .badge-inactive { background: #fee2e2; color: #b91c1c; }
    .empty-cell { text-align: center; color: var(--muted-text, #94a3b8); padding: 2rem; }
    .action-cell { white-space: nowrap; }
  `]
})
export class AdminComponent implements OnInit {
  private readonly storeService = inject(StoreService);

  currentTab: 'products' | 'categories' | 'settings' = 'products';
  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);
  settings = signal<StoreSettings | null>(null);

  themePresets = THEME_PRESETS;

  // Form Produto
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

  // Form Categoria
  editingCategoryId: number | null = null;
  catForm = { name: '', slug: '', description: '' };

  // Form Configurações
  settingsForm: StoreSettingsRequest = {
    storeName: '',
    description: '',
    currencyCode: 'BRL',
    currencySymbol: 'R$',
    primaryColor: '#0284c7',
    accentColor: '#059669',
    logoUrl: '',
    themePreset: 'ocean-blue',
    headerBgColor: '#ffffff',
    headerTextColor: '#0284c7',
    pageBgColor: '#f8fafc',
    textColor: '#1e293b',
    footerBgColor: '#ffffff',
    footerTextColor: '#64748b'
  };

  ngOnInit(): void {
    this.refreshData();
  }

  refreshData(): void {
    this.storeService.getCategories().subscribe(c => this.categories.set(c));
    this.storeService.getAllProducts().subscribe(p => this.products.set(p));
    this.loadSettings();
  }

  loadSettings(): void {
    this.storeService.getSettings().subscribe(s => {
      this.settings.set(s);
      this.settingsForm = {
        storeName: s.storeName,
        description: s.description || '',
        currencyCode: s.currencyCode,
        currencySymbol: s.currencySymbol,
        primaryColor: s.primaryColor || '#0284c7',
        accentColor: s.accentColor || '#059669',
        logoUrl: s.logoUrl || '',
        themePreset: s.themePreset || 'ocean-blue',
        headerBgColor: s.headerBgColor || '#ffffff',
        headerTextColor: s.headerTextColor || s.primaryColor || '#0284c7',
        pageBgColor: s.pageBgColor || '#f8fafc',
        textColor: s.textColor || '#1e293b',
        footerBgColor: s.footerBgColor || '#ffffff',
        footerTextColor: s.footerTextColor || '#64748b'
      };
    });
  }

  // --- Temas e Cores ---
  applyThemePreset(preset: ThemePreset): void {
    this.settingsForm.themePreset = preset.id;
    this.settingsForm.primaryColor = preset.primaryColor;
    this.settingsForm.accentColor = preset.accentColor;
    this.settingsForm.headerBgColor = preset.headerBgColor;
    this.settingsForm.headerTextColor = preset.headerTextColor;
    this.settingsForm.pageBgColor = preset.pageBgColor;
    this.settingsForm.textColor = preset.textColor;
    this.settingsForm.footerBgColor = preset.footerBgColor;
    this.settingsForm.footerTextColor = preset.footerTextColor;
    this.applyLiveThemePreview(this.settingsForm);
  }

  onCustomColorChange(): void {
    this.settingsForm.themePreset = 'custom';
    this.applyLiveThemePreview(this.settingsForm);
  }

  private applyLiveThemePreview(form: StoreSettingsRequest): void {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      root.style.setProperty('--primary-color', form.primaryColor);
      root.style.setProperty('--primary', form.primaryColor);
      root.style.setProperty('--accent-color', form.accentColor);
      root.style.setProperty('--accent', form.accentColor);
      root.style.setProperty('--header-bg', form.headerBgColor);
      root.style.setProperty('--header-text', form.headerTextColor);
      root.style.setProperty('--page-bg', form.pageBgColor);
      root.style.setProperty('--text-color', form.textColor);
      root.style.setProperty('--footer-bg', form.footerBgColor);
      root.style.setProperty('--footer-text', form.footerTextColor);

      const isDark = form.pageBgColor.toLowerCase() === '#0f172a' || form.pageBgColor.toLowerCase() === '#1e293b';
      root.style.setProperty('--card-bg', isDark ? '#1e293b' : '#ffffff');
      root.style.setProperty('--card-border', isDark ? '#334155' : '#e2e8f0');
      root.style.setProperty('--muted-text', isDark ? '#94a3b8' : '#64748b');

      document.body.style.backgroundColor = form.pageBgColor;
    }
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
      if (pair.key.trim() && pair.value.trim()) {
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
        this.settings.set(updated);
        this.applyLiveThemePreview(this.settingsForm);
        alert('Configurações e tema salvos com sucesso!');
      },
      error: (err) => {
        alert(err?.error?.detail || 'Erro ao salvar configurações.');
      }
    });
  }
}
