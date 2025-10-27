export interface User {
  id: string;
  name: string;
  email: string;
  phoneNumber?: string;
  businessName: string;
  businessDescription: string;
  storeSlug: string;
  whatsappNumber?: string;
  plan: 'free' | 'premium';
  createdAt: Date;
}

export interface Product {
  id: string;
  ownerId: string;
  name: string;
  description: string;
  price: number;
  imageURL: string;
  category: string;
  createdAt: Date;
}

export interface Stats {
  storeId: string;
  viewsCount: number;
  lastVisitDate: Date;
}
