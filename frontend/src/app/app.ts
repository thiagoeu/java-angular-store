import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StoreService } from './services/store.service';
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
            🛍️ {{ settings()?.storeName || 'Loja Web' }}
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
    .app-shell { display: flex; flex-direction: column; min-height: 100vh; background: #f8fafc; color: #1e293b; }
    .navbar { background: white; border-bottom: 1px solid #e2e8f0; position: sticky; top: 0; z-index: 100; }
    .nav-container { max-width: 1200px; margin: 0 auto; padding: 0.8rem 1.5rem; display: flex; justify-content: space-between; align-items: center; }
    .logo { font-size: 1.25rem; font-weight: bold; color: #0284c7; text-decoration: none; display: flex; align-items: center; gap: 0.5rem; }
    .nav-links { display: flex; gap: 1rem; }
    .nav-links a { text-decoration: none; color: #64748b; font-weight: 500; padding: 0.4rem 0.8rem; border-radius: 6px; transition: all 0.2s; }
    .nav-links a:hover, .nav-links a.active { color: #0284c7; background: #e0f2fe; }
    .main-content { flex: 1; }
    .footer { text-align: center; padding: 1.5rem; font-size: 0.85rem; color: #94a3b8; border-top: 1px solid #e2e8f0; background: white; }
  `]
})
export class App implements OnInit {
  private readonly storeService = inject(StoreService);
  settings = signal<StoreSettings | null>(null);

  ngOnInit(): void {
    this.storeService.getSettings().subscribe(s => this.settings.set(s));
  }
}
