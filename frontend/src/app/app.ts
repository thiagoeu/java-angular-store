import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StoreService } from './services/store.service';
import { SeoService } from './services/seo.service';
import { ThemeService } from './services/theme.service';
import { StoreSettings } from './models/store.models';
import { UI_TEXTS } from './constants/ui-texts';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  private readonly storeService = inject(StoreService);
  private readonly seoService = inject(SeoService);
  private readonly themeService = inject(ThemeService);

  readonly texts = UI_TEXTS;
  settings = signal<StoreSettings | null>(null);

  ngOnInit(): void {
    this.storeService.getSettings().subscribe(s => {
      this.settings.set(s);
      this.themeService.applyTheme(s);
      this.seoService.updatePageMeta({
        title: s.storeName,
        description: s.description,
        imageUrl: s.logoUrl
      });
    });
  }
}
