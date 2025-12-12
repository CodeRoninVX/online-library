import React, { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  CircularProgress,
} from '@mui/material';
import { Edit, Delete, Add } from '@mui/icons-material';
import { Layout } from '../../components/Layout/Layout';
import { genresApi } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import type { Genre, CreateGenreRequest } from '../../types';

export const AdminGenresPage: React.FC = () => {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [genres, setGenres] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [editingGenre, setEditingGenre] = useState<Genre | null>(null);
  const [formData, setFormData] = useState<CreateGenreRequest>({
    name: '',
    description: '',
  });

  useEffect(() => {
    if (!isAdmin) {
      navigate('/');
      return;
    }
    loadGenres();
  }, [isAdmin, navigate]);

  const loadGenres = async () => {
    setLoading(true);
    try {
      const data = await genresApi.getAll();
      setGenres(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Помилка завантаження');
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = (genre?: Genre) => {
    if (genre) {
      setEditingGenre(genre);
      setFormData({
        name: genre.name,
        description: genre.description || '',
      });
    } else {
      setEditingGenre(null);
      setFormData({
        name: '',
        description: '',
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingGenre(null);
  };

  const handleSubmit = async () => {
    try {
      if (editingGenre) {
        await genresApi.update(editingGenre.id, formData);
      } else {
        await genresApi.create(formData);
      }
      handleClose();
      loadGenres();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Помилка');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Ви впевнені, що хочете видалити цей жанр?')) {
      return;
    }
    try {
      await genresApi.delete(id);
      loadGenres();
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
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          Управління жанрами
        </Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen()}>
          Додати жанр
        </Button>
      </Box>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Назва</TableCell>
              <TableCell>Опис</TableCell>
              <TableCell>Дії</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {genres.map((genre) => (
              <TableRow key={genre.id}>
                <TableCell>{genre.name}</TableCell>
                <TableCell>{genre.description || '-'}</TableCell>
                <TableCell>
                  <IconButton onClick={() => handleOpen(genre)}>
                    <Edit />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(genre.id)} color="error">
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>{editingGenre ? 'Редагувати жанр' : 'Додати жанр'}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
            <TextField
              label="Назва"
              fullWidth
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
            <TextField
              label="Опис"
              fullWidth
              multiline
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Скасувати</Button>
          <Button onClick={handleSubmit} variant="contained">
            Зберегти
          </Button>
        </DialogActions>
      </Dialog>
    </Layout>
  );
};



