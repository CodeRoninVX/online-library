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
import { authorsApi } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import type { Author, CreateAuthorRequest } from '../../types';

export const AdminAuthorsPage: React.FC = () => {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [authors, setAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [editingAuthor, setEditingAuthor] = useState<Author | null>(null);
  const [formData, setFormData] = useState<CreateAuthorRequest>({
    fullName: '',
    bio: '',
    country: '',
    birthYear: undefined,
  });

  useEffect(() => {
    if (!isAdmin) {
      navigate('/');
      return;
    }
    loadAuthors();
  }, [isAdmin, navigate]);

  const loadAuthors = async () => {
    setLoading(true);
    try {
      const data = await authorsApi.getAll();
      setAuthors(data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Помилка завантаження');
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = (author?: Author) => {
    if (author) {
      setEditingAuthor(author);
      setFormData({
        fullName: author.fullName,
        bio: author.bio || '',
        country: author.country || '',
        birthYear: author.birthYear,
      });
    } else {
      setEditingAuthor(null);
      setFormData({
        fullName: '',
        bio: '',
        country: '',
        birthYear: undefined,
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingAuthor(null);
  };

  const handleSubmit = async () => {
    try {
      if (editingAuthor) {
        await authorsApi.update(editingAuthor.id, formData);
      } else {
        await authorsApi.create(formData);
      }
      handleClose();
      loadAuthors();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Помилка');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Ви впевнені, що хочете видалити цього автора?')) {
      return;
    }
    try {
      await authorsApi.delete(id);
      loadAuthors();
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
          Управління авторами
        </Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen()}>
          Додати автора
        </Button>
      </Box>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Ім'я</TableCell>
              <TableCell>Країна</TableCell>
              <TableCell>Рік народження</TableCell>
              <TableCell>Дії</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {authors.map((author) => (
              <TableRow key={author.id}>
                <TableCell>{author.fullName}</TableCell>
                <TableCell>{author.country || '-'}</TableCell>
                <TableCell>{author.birthYear || '-'}</TableCell>
                <TableCell>
                  <IconButton onClick={() => handleOpen(author)}>
                    <Edit />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(author.id)} color="error">
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>{editingAuthor ? 'Редагувати автора' : 'Додати автора'}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
            <TextField
              label="Повне ім'я"
              fullWidth
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              required
            />
            <TextField
              label="Біографія"
              fullWidth
              multiline
              rows={4}
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
            />
            <TextField
              label="Країна"
              fullWidth
              value={formData.country}
              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
            />
            <TextField
              label="Рік народження"
              type="number"
              fullWidth
              value={formData.birthYear || ''}
              onChange={(e) => setFormData({ ...formData, birthYear: Number(e.target.value) || undefined })}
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



