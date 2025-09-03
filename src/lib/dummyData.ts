import { Article, Category } from '../app/types';

export const dummyArticles: Article[] = [
  { id: '1', title: 'Article 1', content: 'Content 1', categoryId: '1', categoryName: 'Tech', createdAt: '2025-09-03' },
  // Tambah lebih banyak dummy data, minimal 20 untuk test pagination/filter
  // ... (tambahkan sendiri untuk lengkap)
];

export const dummyCategories: Category[] = [
  { id: '1', name: 'Tech', description: 'Technology' },
  // ... (tambahkan lebih banyak)
];