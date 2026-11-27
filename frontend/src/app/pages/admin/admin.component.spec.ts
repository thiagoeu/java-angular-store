import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { AdminComponent } from './admin.component';
import { StoreService } from '../../services/store.service';
import { ThemeService } from '../../services/theme.service';
import { Category, Product, StoreSettings } from '../../models/store.models';

describe('AdminComponent', () => {
  let component: AdminComponent;
  let fixture: ComponentFixture<AdminComponent>;
  let themeService: ThemeService;

  const mockSettings: StoreSettings = {
    id: 1,
    storeName: 'Admin Store',
    description: 'Admin Desc',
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
    footerTextColor: '#94a3b8',
    updatedAt: ''
  };

  const mockCategories: Category[] = [
    { id: 1, name: 'Periféricos', slug: 'perifericos', description: '', createdAt: '', updatedAt: '' }
  ];

  const mockProducts: Product[] = [
    {
      id: 1,
      name: 'Mouse',
      sku: 'MS-01',
      description: '',
      price: 50,
      stockQuantity: 10,
      imageUrl: '',
      active: true,
      categoryId: 1,
      categoryName: 'Periféricos',
      attributes: {},
      createdAt: '',
      updatedAt: ''
    }
  ];

  const fakeStoreService = {
    getSettings: () => of(mockSettings),
    getCategories: () => of(mockCategories),
    getAllProducts: () => of(mockProducts),
    updateSettings: () => of(mockSettings)
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminComponent],
      providers: [
        { provide: StoreService, useValue: fakeStoreService },
        ThemeService
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminComponent);
    component = fixture.componentInstance;
    themeService = TestBed.inject(ThemeService);
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve inicializar com a aba de produtos ativa', () => {
    expect(component.currentTab).toBe('products');
    expect(component.products().length).toBe(1);
    expect(component.categories().length).toBe(1);
  });

  it('deve alternar entre abas corretamente', () => {
    component.currentTab = 'categories';
    expect(component.currentTab).toBe('categories');

    component.currentTab = 'settings';
    expect(component.currentTab).toBe('settings');
  });

  it('deve resetar o formulário de produto', () => {
    component.prodForm.name = 'Item Temporário';
    component.editingProductId = 99;
    component.resetProductForm();

    expect(component.editingProductId).toBeNull();
    expect(component.prodForm.name).toBe('');
    expect(component.prodForm.price).toBe(0);
  });

  it('deve aplicar um preset de tema selecionado', () => {
    const applySpy = vi.spyOn(themeService, 'applyTheme');
    const darkPreset = themeService.presets.find(p => p.id === 'dark-emerald');

    if (darkPreset) {
      component.applyThemePreset(darkPreset);
      expect(component.settingsForm.themePreset).toBe('dark-emerald');
      expect(applySpy).toHaveBeenCalledWith(expect.objectContaining({
        themePreset: 'dark-emerald'
      }));
    }
  });
});
