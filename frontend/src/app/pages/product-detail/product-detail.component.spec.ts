import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';
import { ProductDetailComponent } from './product-detail.component';
import { StoreService } from '../../services/store.service';
import { SeoService } from '../../services/seo.service';
import { Product, StoreSettings } from '../../models/store.models';

describe('ProductDetailComponent', () => {
  let component: ProductDetailComponent;
  let fixture: ComponentFixture<ProductDetailComponent>;

  const mockProduct: Product = {
    id: 10,
    name: 'Teclado RGB',
    sku: 'TEC-RGB',
    description: 'Teclado mecânico gamer',
    price: 320,
    stockQuantity: 12,
    imageUrl: '',
    active: true,
    categoryId: 1,
    categoryName: 'Periféricos',
    attributes: { switch: 'Red', conexao: 'USB-C' },
    createdAt: '',
    updatedAt: ''
  };

  const mockSettings: StoreSettings = {
    id: 1,
    storeName: 'Loja Tech',
    description: '',
    currencyCode: 'BRL',
    currencySymbol: 'R$',
    primaryColor: '#0284c7',
    accentColor: '#059669',
    logoUrl: '',
    updatedAt: ''
  };

  const fakeStoreService = {
    getSettings: () => of(mockSettings),
    getProductById: (id: number) => id === 10 ? of(mockProduct) : throwError(() => new Error('Not found'))
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDetailComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({ id: '10' })
            }
          }
        },
        { provide: StoreService, useValue: fakeStoreService },
        SeoService
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });

  it('deve carregar detalhes do produto e suas propriedades', () => {
    expect(component.product()).toBeDefined();
    expect(component.product()?.name).toBe('Teclado RGB');
    expect(component.hasAttributes()).toBe(true);
    expect(component.getAttributesList().length).toBe(2);
  });
});
