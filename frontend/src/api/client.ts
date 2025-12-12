import axios from 'axios';
import type { 
  Book, 
  Author, 
  Genre, 
  Favorite, 
  PageResponse,
  CreateBookRequest,
  CreateAuthorRequest,
  CreateGenreRequest,
  Review,
  ReviewRequest
} from '../types';

const API_BASE_URL = '/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authApi = {
  register: async (email: string, password: string) => {
    const response = await apiClient.post('/auth/register', { email, password });
    return response.data;
  },
  login: async (email: string, password: string) => {
    const response = await apiClient.post('/auth/login', { email, password });
    return response.data;
  },
};

// Books API
export const booksApi = {
  search: async (params: {
    title?: string;
    author?: string;
    genreId?: number;
    page?: number;
    size?: number;
  }): Promise<PageResponse<Book>> => {
    const response = await apiClient.get('/books', { params });
    return response.data;
  },
  getById: async (id: number): Promise<Book> => {
    const response = await apiClient.get(`/books/${id}`);
    return response.data;
  },
  create: async (data: CreateBookRequest): Promise<Book> => {
    const response = await apiClient.post('/books', data);
    return response.data;
  },
  update: async (id: number, data: CreateBookRequest): Promise<Book> => {
    const response = await apiClient.put(`/books/${id}`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/books/${id}`);
  },
};

// Authors API
export const authorsApi = {
  getAll: async (): Promise<Author[]> => {
    const response = await apiClient.get('/authors');
    return response.data;
  },
  getById: async (id: number): Promise<Author> => {
    const response = await apiClient.get(`/authors/${id}`);
    return response.data;
  },
  create: async (data: CreateAuthorRequest): Promise<Author> => {
    const response = await apiClient.post('/authors', data);
    return response.data;
  },
  update: async (id: number, data: CreateAuthorRequest): Promise<Author> => {
    const response = await apiClient.put(`/authors/${id}`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/authors/${id}`);
  },
};

// Genres API
export const genresApi = {
  getAll: async (): Promise<Genre[]> => {
    const response = await apiClient.get('/genres');
    return response.data;
  },
  getById: async (id: number): Promise<Genre> => {
    const response = await apiClient.get(`/genres/${id}`);
    return response.data;
  },
  create: async (data: CreateGenreRequest): Promise<Genre> => {
    const response = await apiClient.post('/genres', data);
    return response.data;
  },
  update: async (id: number, data: CreateGenreRequest): Promise<Genre> => {
    const response = await apiClient.put(`/genres/${id}`, data);
    return response.data;
  },
  delete: async (id: number): Promise<void> => {
    await apiClient.delete(`/genres/${id}`);
  },
};

// Favorites API
export const favoritesApi = {
  getAll: async (): Promise<Favorite[]> => {
    const response = await apiClient.get('/favorites');
    return response.data;
  },
  add: async (bookId: number): Promise<Favorite> => {
    const response = await apiClient.post(`/favorites/${bookId}`);
    return response.data;
  },
  remove: async (bookId: number): Promise<void> => {
    await apiClient.delete(`/favorites/${bookId}`);
  },
  check: async (bookId: number): Promise<boolean> => {
    const response = await apiClient.get(`/favorites/check/${bookId}`);
    return response.data;
  },
};

// Reviews API
export const reviewsApi = {
  getByBookId: async (bookId: number): Promise<Review[]> => {
    const response = await apiClient.get(`/books/${bookId}/reviews`);
    return response.data;
  },
  add: async (bookId: number, data: ReviewRequest): Promise<Review> => {
    const response = await apiClient.post(`/books/${bookId}/reviews`, data);
    return response.data;
  },
};

