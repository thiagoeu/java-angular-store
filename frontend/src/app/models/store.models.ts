export interface StoreSettings {
  id: number;
  storeName: string;
  description: string;
  currencyCode: string;
  currencySymbol: string;
  primaryColor: string;
  accentColor: string;
  logoUrl?: string;
  themePreset?: string;
  headerBgColor?: string;
  headerTextColor?: string;
  pageBgColor?: string;
  textColor?: string;
  footerBgColor?: string;
  footerTextColor?: string;
  updatedAt: string;
}

export interface StoreSettingsRequest {
  storeName: string;
  description: string;
  currencyCode: string;
  currencySymbol: string;
  primaryColor: string;
  accentColor: string;
  logoUrl?: string;
  themePreset?: string;
  headerBgColor: string;
  headerTextColor: string;
  pageBgColor: string;
  textColor: string;
  footerBgColor: string;
  footerTextColor: string;
}

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  primaryColor: string;
  accentColor: string;
  headerBgColor: string;
  headerTextColor: string;
  pageBgColor: string;
  textColor: string;
  footerBgColor: string;
  footerTextColor: string;
}

export const THEME_PRESETS: ThemePreset[] = [
  {
    id: 'ocean-blue',
    name: 'Azul Oceano (Clássico Claro)',
    description: 'Paleta leve, clean e corporativa com cabeçalho limpo e azul vibrante.',
    primaryColor: '#0284c7',
    accentColor: '#059669',
    headerBgColor: '#ffffff',
    headerTextColor: '#0284c7',
    pageBgColor: '#f8fafc',
    textColor: '#1e293b',
    footerBgColor: '#ffffff',
    footerTextColor: '#64748b'
  },
  {
    id: 'dark-emerald',
    name: 'Esmeralda Noturno (Dark Mode)',
    description: 'Modo escuro moderno e premium com contraste esmeralda e fundo grafite.',
    primaryColor: '#10b981',
    accentColor: '#34d399',
    headerBgColor: '#1e293b',
    headerTextColor: '#10b981',
    pageBgColor: '#0f172a',
    textColor: '#f1f5f9',
    footerBgColor: '#1e293b',
    footerTextColor: '#94a3b8'
  },
  {
    id: 'warm-sunset',
    name: 'Âmbar & Café (Quente Sofisticado)',
    description: 'Tons acolhedores com fundo marfim, cabeçalho escuro e âmbar refinado.',
    primaryColor: '#d97706',
    accentColor: '#ea580c',
    headerBgColor: '#1c1917',
    headerTextColor: '#fbbf24',
    pageBgColor: '#fafaf9',
    textColor: '#292524',
    footerBgColor: '#1c1917',
    footerTextColor: '#a8a29e'
  }
];

export interface Category {
  id: number;
  name: string;
  slug: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: number;
  name: string;
  sku: string;
  description: string;
  price: number;
  stockQuantity: number;
  imageUrl: string;
  active: boolean;
  categoryId: number;
  categoryName: string;
  attributes: Record<string, string>;
  createdAt: string;
  updatedAt: string;
}
