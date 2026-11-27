import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StoreService } from '../../services/store.service';
import { ThemeService } from '../../services/theme.service';
import { Category, Product, StoreSettings, StoreSettingsRequest, ThemePreset } from '../../models/store.models';
import { UI_TEXTS } from '../../constants/ui-texts';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin.component.html',
  styleUrl: './admin.component.scss'
})
export class AdminComponent implements OnInit {
  private readonly storeService = inject(StoreService);
  private readonly themeService = inject(ThemeService);

  readonly texts = UI_TEXTS;
  readonly themePresets = this.themeService.presets;

  currentTab: 'products' | 'categories' | 'settings' = 'products';
  products = signal<Product[]>([]);
  categories = signal<Category[]>([]);
  settings = signal<StoreSettings | null>(null);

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

  // --- Temas e Cores (Delegando para ThemeService) ---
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
    this.themeService.applyTheme(this.settingsForm);
  }

  onCustomColorChange(): void {
    this.settingsForm.themePreset = 'custom';
    this.themeService.applyTheme(this.settingsForm);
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
    if (confirm(this.texts.admin.alerts.confirmDeleteProduct)) {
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
    if (confirm(this.texts.admin.alerts.confirmDeleteCategory)) {
      this.storeService.deleteCategory(id).subscribe({
        next: () => this.refreshData(),
        error: (err) => alert(err?.error?.detail || this.texts.admin.alerts.categoryDeleteError)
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
        this.themeService.applyTheme(this.settingsForm);
        alert(this.texts.admin.alerts.settingsSavedSuccess);
      },
      error: (err) => {
        alert(err?.error?.detail || this.texts.admin.alerts.settingsSaveError);
      }
    });
  }
}
