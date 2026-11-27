import { Injectable } from '@angular/core';
import { StoreSettings, StoreSettingsRequest, THEME_PRESETS, ThemePreset } from '../models/store.models';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly presets = THEME_PRESETS;

  applyTheme(settings: Partial<StoreSettings> | StoreSettingsRequest): void {
    if (typeof document === 'undefined') return;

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

    const isDark = this.isDarkColor(pageBg);
    root.style.setProperty('--card-bg', isDark ? '#1e293b' : '#ffffff');
    root.style.setProperty('--card-border', isDark ? '#334155' : '#e2e8f0');
    root.style.setProperty('--muted-text', isDark ? '#94a3b8' : '#64748b');

    document.body.style.backgroundColor = pageBg;
  }

  isDarkColor(hexColor: string): boolean {
    if (!hexColor) return false;
    const cleanHex = hexColor.replace('#', '');
    if (cleanHex.length !== 6 && cleanHex.length !== 3) return false;

    let fullHex = cleanHex;
    if (cleanHex.length === 3) {
      fullHex = cleanHex.split('').map(c => c + c).join('');
    }

    const r = parseInt(fullHex.substring(0, 2), 16);
    const g = parseInt(fullHex.substring(2, 4), 16);
    const b = parseInt(fullHex.substring(4, 6), 16);

    const luminance = 0.299 * r + 0.587 * g + 0.114 * b;
    return luminance < 128;
  }

  getPresetById(id: string): ThemePreset | undefined {
    return this.presets.find(p => p.id === id);
  }
}
