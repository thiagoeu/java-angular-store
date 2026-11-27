import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StoreService } from './services/store.service';
import { SeoService } from './services/seo.service';
import { StoreSettings } from './models/store.models';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-shell">
      <nav class="navbar">
        <div class="nav-container">
          <a routerLink="/" class="logo">
            <img *ngIf="settings()?.logoUrl; else defaultLogo" [src]="settings()?.logoUrl" [alt]="settings()?.storeName" class="logo-img" />
            <ng-template #defaultLogo>
              <span class="logo-icon">🛍️</span>
            </ng-template>
            <span class="logo-text">{{ settings()?.storeName || 'Loja Web' }}</span>
          </a>
          <div class="nav-links">
            <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Vitrine</a>
            <a routerLink="/admin" routerLinkActive="active">Painel Admin</a>
          </div>
        </div>
      </nav>

      <main class="main-content">
        <router-outlet></router-outlet>
      </main>

      <footer class="footer">
        <p>© 2026 {{ settings()?.storeName || 'Loja Web' }} — Desenvolvido com Java Spring Boot & Angular</p>
      </footer>
    </div>
  `,
  styles: [`
    :host {
      --primary: #0284c7;
      --accent: #059669;
    }
    .app-shell { display: flex; flex-direction: column; min-height: 100vh; background: #f8fafc; color: #1e293b; }
    .navbar { background: white; border-bottom: 1px solid #e2e8f0; position: sticky; top: 0; z-index: 100; }
    .nav-container { max-width: 1200px; margin: 0 auto; padding: 0.8rem 1.5rem; display: flex; justify-content: space-between; align-items: center; }
    .logo { font-size: 1.25rem; font-weight: bold; color: var(--primary); text-decoration: none; display: flex; align-items: center; gap: 0.6rem; }
    .logo-img { max-height: 38px; max-width: 120px; object-fit: contain; border-radius: 4px; }
    .logo-icon { font-size: 1.4rem; }
    .nav-links { display: flex; gap: 1rem; }
    .nav-links a { text-decoration: none; color: #64748b; font-weight: 500; padding: 0.4rem 0.8rem; border-radius: 6px; transition: all 0.2s; }
    .nav-links a:hover, .nav-links a.active { color: var(--primary); background: #f0f9ff; }
    .main-content { flex: 1; }
    .footer { text-align: center; padding: 1.5rem; font-size: 0.85rem; color: #94a3b8; border-top: 1px solid #e2e8f0; background: white; }
  `]
})
export class App implements OnInit {
  private readonly storeService = inject(StoreService);
  private readonly seoService = inject(SeoService);
  settings = signal<StoreSettings | null>(null);

  ngOnInit(): void {
    this.storeService.getSettings().subscribe(s => {
      this.settings.set(s);
      this.applyTheme(s);
      this.seoService.updatePageMeta({
        title: s.storeName,
        description: s.description,
        imageUrl: s.logoUrl
      });
    });
  }

  private applyTheme(settings: StoreSettings): void {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      if (settings.primaryColor) {
        root.style.setProperty('--primary-color', settings.primaryColor);
        root.style.setProperty('--primary', settings.primaryColor);
      }
      if (settings.accentColor) {
        root.style.setProperty('--accent-color', settings.accentColor);
        root.style.setProperty('--accent', settings.accentColor);
      }
    }
  }
}
