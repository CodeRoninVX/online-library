import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CircularProgress,
  Alert,
  Button,
} from '@mui/material';
import { Layout } from '../components/Layout/Layout';
import { favoritesApi } from '../api/client';
import { useAuth } from '../context/AuthContext';
import type { Favorite } from '../types';

export const FavoritesPage: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState<Favorite[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (isAuthenticated) {
      loadFavorites();
    } else {
      navigate('/login');
    }
  }, [isAuthenticated, navigate]);

  const loadFavorites = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await favoritesApi.getAll();
      setFavorites(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Помилка завантаження обраного');
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFavorite = async (bookId: number) => {
    try {
      await favoritesApi.remove(bookId);
      loadFavorites();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Помилка');
    }
  };

  if (loading) {
    return (
      <Layout>
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
          <CircularProgress />
        </Box>
      </Layout>
    );
  }

  return (
    <Layout>
      <Typography variant="h4" component="h1" gutterBottom>
        Обране
      </Typography>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {favorites.length === 0 ? (
        <Alert severity="info">У вас немає обраних книг</Alert>
      ) : (
        <Grid container spacing={3}>
          {favorites.map((favorite) => (
            <Grid item xs={12} sm={6} md={4} key={favorite.id}>
              <Card sx={{ height: '100%' }}>
                <CardMedia
                  component="img"
                  height="300"
                  image={favorite.book.coverImageUrl || 'https://via.placeholder.com/300x400?text=Немає+зображення'}
                  alt={favorite.book.title}
                  sx={{ cursor: 'pointer' }}
                  onClick={() => navigate(`/books/${favorite.book.id}`)}
                />
                <CardContent>
                  <Typography variant="h6" component="h2" noWrap>
                    {favorite.book.title}
                  </Typography>
                  <Typography color="text.secondary">
                    {favorite.book.author.fullName}
                  </Typography>
                  <Button
                    variant="outlined"
                    color="error"
                    size="small"
                    onClick={() => handleRemoveFavorite(favorite.book.id)}
                    sx={{ mt: 2 }}
                  >
                    Видалити з обраного
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      )}
    </Layout>
  );
};



