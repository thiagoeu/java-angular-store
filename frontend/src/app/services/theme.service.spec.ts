import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';
import { StoreSettings } from '../models/store.models';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ThemeService]
    });
    service = TestBed.inject(ThemeService);
  });

  it('deve ser instanciado corretamente', () => {
    expect(service).toBeTruthy();
  });

  describe('isDarkColor', () => {
    it('deve identificar cores escuras corretamente', () => {
      expect(service.isDarkColor('#000000')).toBe(true);
      expect(service.isDarkColor('#121212')).toBe(true);
      expect(service.isDarkColor('#1e293b')).toBe(true);
      expect(service.isDarkColor('#000')).toBe(true);
    });

    it('deve identificar cores claras corretamente', () => {
      expect(service.isDarkColor('#ffffff')).toBe(false);
      expect(service.isDarkColor('#f8fafc')).toBe(false);
      expect(service.isDarkColor('#fff')).toBe(false);
    });

    it('deve retornar false para valores inválidos ou vazios', () => {
      expect(service.isDarkColor('')).toBe(false);
      expect(service.isDarkColor('invalid-hex')).toBe(false);
    });
  });

  describe('getPresetById', () => {
    it('deve retornar o preset correto quando existente', () => {
      const preset = service.getPresetById('ocean-blue');
      expect(preset).toBeDefined();
      expect(preset?.name).toContain('Azul Oceano');
    });

    it('deve retornar undefined para preset inexistente', () => {
      expect(service.getPresetById('inexistente')).toBeUndefined();
    });
  });

  describe('applyTheme', () => {
    it('deve aplicar variáveis de CSS custom properties e cor de fundo do body', () => {
      const settings: Partial<StoreSettings> = {
        primaryColor: '#0284c7',
        accentColor: '#059669',
        headerBgColor: '#1e293b',
        headerTextColor: '#ffffff',
        pageBgColor: '#0f172a',
        textColor: '#f1f5f9',
        footerBgColor: '#1e293b',
        footerTextColor: '#94a3b8'
      };

      service.applyTheme(settings);

      const root = document.documentElement;
      expect(root.style.getPropertyValue('--primary')).toBe('#0284c7');
      expect(root.style.getPropertyValue('--accent')).toBe('#059669');
      expect(root.style.getPropertyValue('--page-bg')).toBe('#0f172a');
      expect(root.style.getPropertyValue('--card-bg')).toBe('#1e293b'); // Dark page bg -> dark card
      expect(document.body.style.backgroundColor).toBe('rgb(15, 23, 42)');
    });

    it('deve aplicar variáveis para tema claro', () => {
      const settings: Partial<StoreSettings> = {
        pageBgColor: '#ffffff'
      };

      service.applyTheme(settings);

      const root = document.documentElement;
      expect(root.style.getPropertyValue('--card-bg')).toBe('#ffffff');
      expect(root.style.getPropertyValue('--card-border')).toBe('#e2e8f0');
    });
  });
});
