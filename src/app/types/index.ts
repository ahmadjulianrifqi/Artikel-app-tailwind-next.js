export interface User {
  id: string;
  name: string; // ✅ tambahkan name
  email: string;
  role: 'user' | 'admin';
  token: string;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  categoryId: string;
  categoryName: string;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}

export interface RegisterFormData extends LoginFormData {
  name: string; // ✅ tambahkan name agar konsisten dengan User
  role: 'user' | 'admin';
}

export interface ArticleFormData {
  title: string;
  content: string;
  categoryId: string;
}

export interface CategoryFormData {
  name: string;
  description?: string;
}

export interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
}

export interface ApiResponse<T> {
  data: T;
  meta?: PaginationMeta;
  message?: string;
}
