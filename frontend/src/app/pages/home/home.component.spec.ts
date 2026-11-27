import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { HomeComponent } from './home.component';
import { StoreService } from '../../services/store.service';
import { SeoService } from '../../services/seo.service';
import { Category, Product, StoreSettings } from '../../models/store.models';

describe('HomeComponent', () => {
  let component: HomeComponent;
  let fixture: ComponentFixture<HomeComponent>;

  const mockSettings: StoreSettings = {
    id: 1,
    storeName: 'Loja Exemplo',
    description: 'A melhor loja',
    currencyCode: 'BRL',
    currencySymbol: 'R$',
    primaryColor: '#0284c7',
    accentColor: '#059669',
    logoUrl: '',
    updatedAt: ''
  };

  const mockCategories: Category[] = [
    { id: 1, name: 'Informática', slug: 'informatica', description: '', createdAt: '', updatedAt: '' },
    { id: 2, name: 'Games', slug: 'games', description: '', createdAt: '', updatedAt: '' }
  ];

  const mockProducts: Product[] = [
    {
      id: 101,
      name: 'Notebook Dell',
      sku: 'NOT-01',
      description: 'Notebook potente',
      price: 4500,
      stockQuantity: 5,
      imageUrl: '',
      active: true,
      categoryId: 1,
      categoryName: 'Informática',
      attributes: {},
      createdAt: '',
      updatedAt: ''
    },
    {
      id: 102,
      name: 'Console PS5',
      sku: 'CON-01',
      description: 'Vídeo game da Sony',
      price: 3800,
      stockQuantity: 3,
      imageUrl: '',
      active: true,
      categoryId: 2,
      categoryName: 'Games',
      attributes: {},
      createdAt: '',
      updatedAt: ''
    }
  ];

  const fakeStoreService = {
    getSettings: () => of(mockSettings),
    getCategories: () => of(mockCategories),
    getActiveProducts: () => of(mockProducts)
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeComponent],
      providers: [
        provideRouter([]),
        { provide: StoreService, useValue: fakeStoreService },
        SeoService
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(HomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve carregar configurações, categorias e produtos na inicialização', () => {
    expect(component.settings()?.storeName).toBe('Loja Exemplo');
    expect(component.categories().length).toBe(2);
    expect(component.products().length).toBe(2);
  });

  it('deve filtrar produtos ao selecionar uma categoria', () => {
    component.selectCategory(1);
    expect(component.selectedCategoryId()).toBe(1);
    expect(component.products().length).toBe(1);
    expect(component.products()[0].name).toBe('Notebook Dell');

    component.selectCategory(null);
    expect(component.products().length).toBe(2);
  });

  it('deve filtrar produtos pela barra de busca', () => {
    component.searchQuery = 'ps5';
    component.applyFilters();
    expect(component.products().length).toBe(1);
    expect(component.products()[0].name).toBe('Console PS5');
  });

  it('deve retornar lista vazia quando nenhum produto corresponder à busca', () => {
    component.searchQuery = 'termo-inexistente';
    component.applyFilters();
    expect(component.products().length).toBe(0);
  });
});
