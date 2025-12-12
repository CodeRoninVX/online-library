export interface User {
  email: string;
  role: 'USER' | 'ADMIN';
}

export interface Author {
  id: number;
  fullName: string;
  bio?: string;
  country?: string;
  birthYear?: number;
}

export interface Genre {
  id: number;
  name: string;
  description?: string;
}

export interface Book {
  id: number;
  title: string;
  author: Author;
  genres: Genre[];
  publicationYear?: number;
  coverImageUrl?: string;
  shortDescription?: string;
  createdAt: string;
  averageRating?: number;
}

export interface Review {
  id: number;
  bookId: number;
  userEmail: string;
  rating: number;
  comment?: string;
  createdAt: string;
}

export interface ReviewRequest {
  rating: number;
  comment?: string;
}

export interface Favorite {
  id: number;
  book: Book;
  createdAt: string;
}

export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface CreateBookRequest {
  title: string;
  authorId: number;
  genreIds?: number[];
  publicationYear?: number;
  coverImageUrl?: string;
  shortDescription?: string;
}

export interface CreateAuthorRequest {
  fullName: string;
  bio?: string;
  country?: string;
  birthYear?: number;
}

export interface CreateGenreRequest {
  name: string;
  description?: string;
}

