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
      display: block;
    }
    .app-shell {
      display: flex;
      flex-direction: column;
      min-height: 100vh;
      background: var(--page-bg, #f8fafc);
      color: var(--text-color, #1e293b);
      transition: background 0.25s ease, color 0.25s ease;
    }
    .navbar {
      background: var(--header-bg, #ffffff);
      border-bottom: 1px solid var(--card-border, #e2e8f0);
      position: sticky;
      top: 0;
      z-index: 100;
      transition: background 0.25s ease, border-color 0.25s ease;
    }
    .nav-container {
      max-width: 1200px;
      margin: 0 auto;
      padding: 0.8rem 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .logo {
      font-size: 1.25rem;
      font-weight: bold;
      color: var(--header-text, var(--primary, #0284c7));
      text-decoration: none;
      display: flex;
      align-items: center;
      gap: 0.6rem;
    }
    .logo-img {
      max-height: 38px;
      max-width: 120px;
      object-fit: contain;
      border-radius: 4px;
    }
    .logo-icon {
      font-size: 1.4rem;
    }
    .nav-links {
      display: flex;
      gap: 1rem;
    }
    .nav-links a {
      text-decoration: none;
      color: var(--header-text, #64748b);
      opacity: 0.85;
      font-weight: 500;
      padding: 0.4rem 0.8rem;
      border-radius: 6px;
      transition: all 0.2s;
    }
    .nav-links a:hover, .nav-links a.active {
      opacity: 1;
      color: var(--header-text, var(--primary, #0284c7));
      background: rgba(125, 125, 125, 0.12);
    }
    .main-content {
      flex: 1;
    }
    .footer {
      text-align: center;
      padding: 1.5rem;
      font-size: 0.85rem;
      color: var(--footer-text, #94a3b8);
      border-top: 1px solid var(--card-border, #e2e8f0);
      background: var(--footer-bg, #ffffff);
      transition: background 0.25s ease, border-color 0.25s ease;
    }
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
      const primary = settings.primaryColor || '#0284c7';
      const accent = settings.accentColor || '#059669';
      const headerBg = settings.headerBgColor || '#ffffff';
      const headerText = settings.headerTextColor || primary;
      const pageBg = settings.pageBgColor || '#f8fafc';
      const textColor = settings.textColor || '#1e293b';
      const footerBg = settings.footerBgColor || '#ffffff';
      const footerText = settings.footerTextColor || '#64748b';

      root.style.setProperty('--primary-color', primary);
      root.style.setProperty('--primary', primary);
      root.style.setProperty('--accent-color', accent);
      root.style.setProperty('--accent', accent);

      root.style.setProperty('--header-bg', headerBg);
      root.style.setProperty('--header-text', headerText);
      root.style.setProperty('--page-bg', pageBg);
      root.style.setProperty('--text-color', textColor);
      root.style.setProperty('--footer-bg', footerBg);
      root.style.setProperty('--footer-text', footerText);

      // Adaptacao de superficie de cartoes e bordas conforme luminosidade de fundo
      const isDark = pageBg.toLowerCase() === '#0f172a' || pageBg.toLowerCase() === '#1e293b' || pageBg.toLowerCase() === '#18181b';
      root.style.setProperty('--card-bg', isDark ? '#1e293b' : '#ffffff');
      root.style.setProperty('--card-border', isDark ? '#334155' : '#e2e8f0');
      root.style.setProperty('--muted-text', isDark ? '#94a3b8' : '#64748b');

      document.body.style.backgroundColor = pageBg;
    }
  }
}
