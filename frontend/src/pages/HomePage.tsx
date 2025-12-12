import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Button, Container } from '@mui/material';
import { Layout } from '../components/Layout/Layout';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <Layout>
      <Box sx={{ textAlign: 'center', py: 8 }}>
        <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 600 }}>
          Онлайн Бібліотека
        </Typography>
        <Typography variant="h5" color="text.secondary" paragraph sx={{ maxWidth: 800, mx: 'auto', mb: 3 }}>
          Ласкаво просимо до онлайн-каталогу книг! Тут ви можете переглядати величезну колекцію літературних творів, 
          шукати книги за назвою, автором або жанром, читати відгуки інших читачів та додавати улюблені твори до свого списку обраного.
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph sx={{ maxWidth: 600, mx: 'auto', mb: 4 }}>
          Наш каталог містить книги різних жанрів та авторів. Використовуйте зручні фільтри для пошуку потрібної книги, 
          переглядайте детальну інформацію про кожну книгу та залишайте свої відгуки.
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={() => navigate('/books')}
          sx={{ mt: 2, px: 4, py: 1.5 }}
        >
          Перейти до каталогу
        </Button>
      </Box>
    </Layout>
  );
};

