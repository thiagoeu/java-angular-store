import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { StoreService } from './store.service';
import { Category, Product, StoreSettings } from '../models/store.models';

describe('StoreService', () => {
  let service: StoreService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        StoreService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(StoreService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('deve buscar configurações da loja via GET /api/v1/store-settings', () => {
    const mockSettings: StoreSettings = {
      id: 1,
      storeName: 'Loja Teste',
      description: 'Desc',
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
      updatedAt: '2026-11-27T10:00:00Z'
    };

    service.getSettings().subscribe(settings => {
      expect(settings.storeName).toBe('Loja Teste');
      expect(settings.currencyCode).toBe('BRL');
    });

    const req = httpMock.expectOne('/api/v1/store-settings');
    expect(req.request.method).toBe('GET');
    req.flush(mockSettings);
  });

  it('deve atualizar configurações via PUT /api/v1/store-settings', () => {
    const updatePayload = { storeName: 'Loja Atualizada' };
    const mockResponse: any = { ...updatePayload, id: 1 };

    service.updateSettings(updatePayload).subscribe(res => {
      expect(res.storeName).toBe('Loja Atualizada');
    });

    const req = httpMock.expectOne('/api/v1/store-settings');
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual(updatePayload);
    req.flush(mockResponse);
  });

  it('deve listar categorias via GET /api/v1/categories', () => {
    const mockCategories: Category[] = [
      { id: 1, name: 'Eletrônicos', slug: 'eletronicos', description: '', createdAt: '2026-11-27T10:00:00Z', updatedAt: '2026-11-27T10:00:00Z' }
    ];

    service.getCategories().subscribe(categories => {
      expect(categories.length).toBe(1);
      expect(categories[0].name).toBe('Eletrônicos');
    });

    const req = httpMock.expectOne('/api/v1/categories');
    expect(req.request.method).toBe('GET');
    req.flush(mockCategories);
  });

  it('deve criar categoria via POST /api/v1/categories', () => {
    const newCat = { name: 'Móveis', slug: 'moveis' };
    const mockResponse: Category = { id: 2, name: 'Móveis', slug: 'moveis', description: '', createdAt: '2026-11-27T10:00:00Z', updatedAt: '2026-11-27T10:00:00Z' };

    service.createCategory(newCat).subscribe(res => {
      expect(res.id).toBe(2);
      expect(res.name).toBe('Móveis');
    });

    const req = httpMock.expectOne('/api/v1/categories');
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('deve deletar categoria via DELETE /api/v1/categories/:id', () => {
    service.deleteCategory(5).subscribe();

    const req = httpMock.expectOne('/api/v1/categories/5');
    expect(req.request.method).toBe('DELETE');
    req.flush(null);
  });

  it('deve listar produtos filtrados com query params corretos', () => {
    const mockProducts: Product[] = [
      {
        id: 1,
        name: 'Teclado',
        sku: 'TEC-01',
        description: '',
        price: 150,
        stockQuantity: 10,
        imageUrl: '',
        active: true,
        categoryId: 1,
        categoryName: 'Periféricos',
        attributes: {},
        createdAt: '2026-11-27T10:00:00Z',
        updatedAt: '2026-11-27T10:00:00Z'
      }
    ];

    service.getProducts({ categoryId: 1, active: true, search: 'tec' }).subscribe(products => {
      expect(products.length).toBe(1);
      expect(products[0].sku).toBe('TEC-01');
    });

    const req = httpMock.expectOne(request =>
      request.url === '/api/v1/products' &&
      request.params.get('categoryId') === '1' &&
      request.params.get('active') === 'true' &&
      request.params.get('search') === 'tec'
    );
    expect(req.request.method).toBe('GET');
    req.flush(mockProducts);
  });

  it('deve buscar produto por ID via GET /api/v1/products/:id', () => {
    const mockProduct: Product = {
      id: 10,
      name: 'Monitor',
      sku: 'MON-01',
      description: '',
      price: 900,
      stockQuantity: 5,
      imageUrl: '',
      active: true,
      categoryId: 1,
      categoryName: 'Monitores',
      attributes: {},
      createdAt: '2026-11-27T10:00:00Z',
      updatedAt: '2026-11-27T10:00:00Z'
    };

    service.getProductById(10).subscribe(p => {
      expect(p.name).toBe('Monitor');
    });

    const req = httpMock.expectOne('/api/v1/products/10');
    expect(req.request.method).toBe('GET');
    req.flush(mockProduct);
  });
});
