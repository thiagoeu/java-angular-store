export interface StoreSettings {
  id: number;
  storeName: string;
  description: string;
  currencyCode: string;
  currencySymbol: string;
  primaryColor: string;
  accentColor: string;
  logoUrl?: string;
  updatedAt: string;
}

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
