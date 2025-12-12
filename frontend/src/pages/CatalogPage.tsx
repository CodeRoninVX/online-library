import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Pagination,
  CircularProgress,
  Alert,
  Rating,
} from '@mui/material';
import { Search } from '@mui/icons-material';
import { Layout } from '../components/Layout/Layout';
import { booksApi, genresApi } from '../api/client';
import type { Book, Genre } from '../types';

type SortOption = 'title' | 'year' | 'rating';

export const CatalogPage: React.FC = () => {
  const [allBooks, setAllBooks] = useState<Book[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  // Фільтри
  const [titleFilter, setTitleFilter] = useState('');
  const [authorFilter, setAuthorFilter] = useState('');
  const [genreFilter, setGenreFilter] = useState<number | ''>('');
  const [sortBy, setSortBy] = useState<SortOption>('title');
  
  // Пагінація
  const [page, setPage] = useState(1);
  const itemsPerPage = 12;
  
  const navigate = useNavigate();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    setError(null);
    try {
      // Завантажуємо всі книги (великий розмір сторінки)
      const response = await booksApi.search({ page: 0, size: 1000 });
      setAllBooks(response.content);
      
      const genresData = await genresApi.getAll();
      setGenres(genresData);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Помилка завантаження книг');
    } finally {
      setLoading(false);
    }
  };

  // Клієнтська фільтрація та сортування
  const filteredAndSortedBooks = useMemo(() => {
    let filtered = [...allBooks];

    // Фільтр за назвою
    if (titleFilter.trim()) {
      const titleLower = titleFilter.toLowerCase();
      filtered = filtered.filter(book =>
        book.title.toLowerCase().includes(titleLower)
      );
    }

    // Фільтр за автором
    if (authorFilter.trim()) {
      const authorLower = authorFilter.toLowerCase();
      filtered = filtered.filter(book =>
        book.author.fullName.toLowerCase().includes(authorLower)
      );
    }

    // Фільтр за жанром
    if (genreFilter) {
      filtered = filtered.filter(book =>
        book.genres.some(genre => genre.id === genreFilter)
      );
    }

    // Сортування
    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'title':
          return a.title.localeCompare(b.title, 'uk');
        case 'year':
          return (b.publicationYear || 0) - (a.publicationYear || 0);
        case 'rating':
          const ratingA = a.averageRating || 0;
          const ratingB = b.averageRating || 0;
          return ratingB - ratingA;
        default:
          return 0;
      }
    });

    return filtered;
  }, [allBooks, titleFilter, authorFilter, genreFilter, sortBy]);

  // Пагінація
  const totalPages = Math.ceil(filteredAndSortedBooks.length / itemsPerPage);
  const paginatedBooks = filteredAndSortedBooks.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const handleSearch = () => {
    setPage(1); // Скидаємо на першу сторінку при пошуку
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <Layout>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          Каталог книг
        </Typography>
        
        {/* Фільтри та пошук */}
        <Box sx={{ 
          display: 'flex', 
          gap: 2, 
          mb: 4, 
          flexWrap: 'wrap',
          alignItems: 'flex-end'
        }}>
          <TextField
            label="Назва"
            value={titleFilter}
            onChange={(e) => setTitleFilter(e.target.value)}
            onKeyPress={handleKeyPress}
            sx={{ minWidth: 200 }}
            placeholder="Введіть назву..."
          />
          <TextField
            label="Автор"
            value={authorFilter}
            onChange={(e) => setAuthorFilter(e.target.value)}
            onKeyPress={handleKeyPress}
            sx={{ minWidth: 200 }}
            placeholder="Введіть автора..."
          />
          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel>Жанр</InputLabel>
            <Select
              value={genreFilter}
              label="Жанр"
              onChange={(e) => {
                setGenreFilter(e.target.value as number | '');
                setPage(1);
              }}
            >
              <MenuItem value="">Всі жанри</MenuItem>
              {genres.map((genre) => (
                <MenuItem key={genre.id} value={genre.id}>
                  {genre.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel>Сортувати</InputLabel>
            <Select
              value={sortBy}
              label="Сортувати"
              onChange={(e) => {
                setSortBy(e.target.value as SortOption);
                setPage(1);
              }}
            >
              <MenuItem value="title">За назвою (А → Я)</MenuItem>
              <MenuItem value="year">За роком (новіші спочатку)</MenuItem>
              <MenuItem value="rating">За рейтингом</MenuItem>
            </Select>
          </FormControl>
          <Button
            variant="contained"
            startIcon={<Search />}
            onClick={handleSearch}
            sx={{ minHeight: 56 }}
          >
            Пошук
          </Button>
        </Box>

        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress />
          </Box>
        ) : (
          <>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Знайдено книг: {filteredAndSortedBooks.length}
            </Typography>
            
            {paginatedBooks.length === 0 ? (
              <Alert severity="info">Книги не знайдено за вказаними фільтрами</Alert>
            ) : (
              <>
                <Grid container spacing={3}>
                  {paginatedBooks.map((book) => (
                    <Grid item xs={12} sm={6} md={4} key={book.id}>
                      <Card
                        sx={{ 
                          height: '100%', 
                          display: 'flex', 
                          flexDirection: 'column',
                          cursor: 'pointer',
                          transition: 'transform 0.2s',
                          '&:hover': {
                            transform: 'translateY(-4px)',
                            boxShadow: 4
                          }
                        }}
                        onClick={() => navigate(`/books/${book.id}`)}
                      >
                        <Box sx={{ position: 'relative', height: 400, backgroundColor: '#f5f5f5' }}>
                          {book.coverImageUrl ? (
                            <CardMedia
                              component="img"
                              sx={{ 
                                height: 400,
                                objectFit: 'cover',
                                width: '100%'
                              }}
                              image={book.coverImageUrl}
                              alt={book.title}
                              onError={(e: any) => {
                                e.target.style.display = 'none';
                              }}
                            />
                          ) : null}
                          {(!book.coverImageUrl || !book.coverImageUrl.trim()) && (
                            <Box
                              sx={{
                                height: 400,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                backgroundColor: '#e0e0e0',
                                color: '#666'
                              }}
                            >
                              <Typography variant="body2">Без обкладинки</Typography>
                            </Box>
                          )}
                        </Box>
                        <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                          <Typography variant="h6" component="h2" noWrap sx={{ mb: 1 }}>
                            {book.title}
                          </Typography>
                          <Typography color="text.secondary" sx={{ mb: 1 }}>
                            {book.author.fullName}
                          </Typography>
                          {book.averageRating !== undefined && book.averageRating !== null && (
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                              <Rating value={book.averageRating} precision={0.1} readOnly size="small" />
                              <Typography variant="body2" color="text.secondary">
                                {book.averageRating.toFixed(1)}
                              </Typography>
                            </Box>
                          )}
                          {book.publicationYear && (
                            <Typography variant="body2" color="text.secondary">
                              {book.publicationYear}
                            </Typography>
                          )}
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
                
                {totalPages > 1 && (
                  <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                    <Pagination
                      count={totalPages}
                      page={page}
                      onChange={(_, value) => setPage(value)}
                    />
                  </Box>
                )}
              </>
            )}
          </>
        )}
      </Box>
    </Layout>
  );
};
