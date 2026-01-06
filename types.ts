export type Role = 'user' | 'admin';

export type Category = 'clothes' | 'makeup' | 'perfumes';

export interface User {
  username: string;
  email: string;
  role: Role;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}