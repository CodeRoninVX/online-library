import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { useAuth } from '../../context/AuthContext';

export const Header: React.FC = () => {
  const { isAuthenticated, isAdmin, logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <AppBar position="static" elevation={2}>
      <Toolbar sx={{ px: { xs: 2, sm: 3 } }}>
        <Typography 
          variant="h6" 
          component={Link} 
          to="/" 
          sx={{ 
            flexGrow: { xs: 1, sm: 0 },
            textDecoration: 'none', 
            color: 'inherit',
            fontWeight: 600,
            mr: { sm: 4 }
          }}
        >
          Онлайн Бібліотека
        </Typography>
        <Box sx={{ 
          display: 'flex', 
          gap: { xs: 1, sm: 2 },
          flexGrow: 1,
          justifyContent: 'flex-end',
          alignItems: 'center',
          flexWrap: 'wrap'
        }}>
          <Button color="inherit" component={Link} to="/books" sx={{ fontWeight: 500 }}>
            Каталог
          </Button>
          {isAuthenticated && (
            <>
              <Button color="inherit" component={Link} to="/favorites" sx={{ fontWeight: 500 }}>
                Обране
              </Button>
              {isAdmin && (
                <>
                  <Button color="inherit" component={Link} to="/admin/books" sx={{ fontWeight: 500 }}>
                    Книги
                  </Button>
                  <Button color="inherit" component={Link} to="/admin/authors" sx={{ fontWeight: 500 }}>
                    Автори
                  </Button>
                  <Button color="inherit" component={Link} to="/admin/genres" sx={{ fontWeight: 500 }}>
                    Жанри
                  </Button>
                </>
              )}
              <Typography 
                variant="body2" 
                sx={{ 
                  display: { xs: 'none', sm: 'block' },
                  alignSelf: 'center',
                  mr: 1,
                  opacity: 0.9
                }}
              >
                {user?.email}
              </Typography>
              <Button 
                color="inherit" 
                onClick={handleLogout}
                sx={{ fontWeight: 500 }}
              >
                Вийти
              </Button>
            </>
          )}
          {!isAuthenticated && (
            <>
              <Button 
                color="inherit" 
                component={Link} 
                to="/login"
                sx={{ fontWeight: 500 }}
              >
                Увійти
              </Button>
              <Button 
                color="inherit" 
                component={Link} 
                to="/register"
                sx={{ fontWeight: 500 }}
              >
                Зареєструватися
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

