import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { of } from 'rxjs';
import { App } from './app';
import { StoreService } from './services/store.service';

describe('App', () => {
  const fakeStoreService = {
    getSettings: () => of({
      id: 1,
      storeName: 'Minha Loja',
      description: 'Desc',
      currencyCode: 'BRL',
      currencySymbol: 'R$',
      updatedAt: ''
    })
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter([]),
        { provide: StoreService, useValue: fakeStoreService }
      ]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render store name in navbar logo', async () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.logo')?.textContent).toContain('Minha Loja');
  });
});
