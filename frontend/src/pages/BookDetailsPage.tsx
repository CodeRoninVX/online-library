import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  CircularProgress,
  Alert,
  Rating,
  TextField,
  Divider,
  Paper,
} from '@mui/material';
import { Favorite, FavoriteBorder } from '@mui/icons-material';
import { Layout } from '../components/Layout/Layout';
import { booksApi, favoritesApi, reviewsApi } from '../api/client';
import { useAuth } from '../context/AuthContext';
import type { Book, Review } from '../types';

export const BookDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const [book, setBook] = useState<Book | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loadingFavorite, setLoadingFavorite] = useState(false);
  
  // Форма відгуку
  const [reviewRating, setReviewRating] = useState<number | null>(5);
  const [reviewComment, setReviewComment] = useState('');
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    if (id) {
      loadBook();
      loadReviews();
      if (isAuthenticated) {
        checkFavorite();
      }
    }
  }, [id, isAuthenticated]);

  const loadBook = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await booksApi.getById(Number(id));
      setBook(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Помилка завантаження книги');
    } finally {
      setLoading(false);
    }
  };

  const loadReviews = async () => {
    try {
      const data = await reviewsApi.getByBookId(Number(id));
      setReviews(data);
    } catch (err) {
      console.error('Failed to load reviews:', err);
    }
  };

  const checkFavorite = async () => {
    try {
      const favorite = await favoritesApi.check(Number(id));
      setIsFavorite(favorite);
    } catch (err) {
      console.error('Failed to check favorite:', err);
    }
  };

  const handleToggleFavorite = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setLoadingFavorite(true);
    try {
      if (isFavorite) {
        await favoritesApi.remove(Number(id));
        setIsFavorite(false);
      } else {
        await favoritesApi.add(Number(id));
        setIsFavorite(true);
      }
    } catch (err: any) {
      alert(err.response?.data?.message || 'Помилка');
    } finally {
      setLoadingFavorite(false);
    }
  };

  const handleSubmitReview = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!reviewRating) {
      alert('Будь ласка, оберіть рейтинг');
      return;
    }

    setSubmittingReview(true);
    try {
      await reviewsApi.add(Number(id), {
        rating: reviewRating,
        comment: reviewComment.trim() || undefined,
      });
      setReviewRating(5);
      setReviewComment('');
      await loadReviews();
      await loadBook(); // Оновити рейтинг книги
    } catch (err: any) {
      alert(err.response?.data?.message || 'Помилка додавання відгуку');
    } finally {
      setSubmittingReview(false);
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

  if (error || !book) {
    return (
      <Layout>
        <Alert severity="error">{error || 'Книгу не знайдено'}</Alert>
      </Layout>
    );
  }

  return (
    <Layout>
      <Button onClick={() => navigate('/books')} sx={{ mb: 2 }}>
        ← Назад до каталогу
      </Button>
      <Card>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', md: 'row' } }}>
          <Box sx={{ position: 'relative', width: { xs: '100%', md: 300 } }}>
            <CardMedia
              component="img"
              sx={{ 
                width: { xs: '100%', md: 300 }, 
                height: { xs: 400, md: 500 },
                objectFit: 'cover'
              }}
              image={book.coverImageUrl || undefined}
              alt={book.title}
              onError={(e: any) => {
                e.target.style.display = 'none';
                e.target.nextSibling?.style?.setProperty('display', 'flex');
              }}
            />
            <Box
              sx={{
                width: { xs: '100%', md: 300 },
                height: { xs: 400, md: 500 },
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#e0e0e0',
                color: '#666'
              }}
            >
              <Typography variant="body1">Без обкладинки</Typography>
            </Box>
          </Box>
          <CardContent sx={{ flex: 1 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
              <Box sx={{ flex: 1 }}>
                <Typography variant="h4" component="h1" gutterBottom>
                  {book.title}
                </Typography>
                <Typography variant="h6" color="text.secondary" gutterBottom>
                  Автор: {book.author.fullName}
                </Typography>
                {book.averageRating !== undefined && book.averageRating !== null && (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, my: 1 }}>
                    <Rating value={book.averageRating} precision={0.1} readOnly />
                    <Typography variant="body1" color="text.secondary">
                      {book.averageRating.toFixed(1)} / 5.0
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ ml: 1 }}>
                      ({reviews.length} {reviews.length === 1 ? 'відгук' : 'відгуків'})
                    </Typography>
                  </Box>
                )}
              </Box>
              {isAuthenticated && (
                <Button
                  variant="outlined"
                  startIcon={isFavorite ? <Favorite /> : <FavoriteBorder />}
                  onClick={handleToggleFavorite}
                  disabled={loadingFavorite}
                  sx={{ ml: 2 }}
                >
                  {isFavorite ? 'У обраному' : 'Додати до обраного'}
                </Button>
              )}
            </Box>
            
            {book.publicationYear && (
              <Typography variant="body1" gutterBottom>
                Рік видання: {book.publicationYear}
              </Typography>
            )}
            
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', my: 2 }}>
              {book.genres.map((genre) => (
                <Chip key={genre.id} label={genre.name} />
              ))}
            </Box>
            
            {book.shortDescription && (
              <Typography variant="body1" paragraph>
                {book.shortDescription}
              </Typography>
            )}
          </CardContent>
        </Box>
      </Card>

      {/* Відгуки */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h5" component="h2" gutterBottom>
          Відгуки
        </Typography>
        
        {/* Форма додавання відгуку */}
        {isAuthenticated ? (
          <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              Залишити відгук
            </Typography>
            <Box sx={{ mb: 2 }}>
              <Typography component="label" variant="body2" sx={{ display: 'block', mb: 1 }}>
                Рейтинг
              </Typography>
              <Rating
                value={reviewRating}
                onChange={(_, newValue) => setReviewRating(newValue)}
                size="large"
              />
            </Box>
            <TextField
              fullWidth
              multiline
              rows={4}
              label="Коментар (необов'язково)"
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              sx={{ mb: 2 }}
              placeholder="Поділіться своїми враженнями про книгу..."
            />
            <Button
              variant="contained"
              onClick={handleSubmitReview}
              disabled={submittingReview || !reviewRating}
            >
              {submittingReview ? 'Відправка...' : 'Надіслати відгук'}
            </Button>
          </Paper>
        ) : (
          <Alert severity="info" sx={{ mb: 3 }}>
            Щоб залишити відгук, увійдіть в систему
          </Alert>
        )}

        <Divider sx={{ my: 3 }} />

        {/* Список відгуків */}
        {reviews.length === 0 ? (
          <Alert severity="info">Ще немає відгуків</Alert>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            {reviews.map((review) => (
              <Paper key={review.id} sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
                  <Box>
                    <Typography variant="subtitle2" fontWeight="bold">
                      {review.userEmail}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                      <Rating value={review.rating} readOnly size="small" />
                      <Typography variant="body2" color="text.secondary">
                        {review.rating} / 5
                      </Typography>
                    </Box>
                  </Box>
                  <Typography variant="caption" color="text.secondary">
                    {new Date(review.createdAt).toLocaleDateString('uk-UA', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </Typography>
                </Box>
                {review.comment && (
                  <Typography variant="body2" sx={{ mt: 1 }}>
                    {review.comment}
                  </Typography>
                )}
              </Paper>
            ))}
          </Box>
        )}
      </Box>
    </Layout>
  );
};
