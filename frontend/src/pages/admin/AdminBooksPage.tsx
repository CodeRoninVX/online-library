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
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Alert,
  CircularProgress,
} from '@mui/material';
import { Edit, Delete, Add } from '@mui/icons-material';
import { Layout } from '../../components/Layout/Layout';
import { booksApi, authorsApi, genresApi } from '../../api/client';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import type { Book, Author, Genre, CreateBookRequest } from '../../types';

export const AdminBooksPage: React.FC = () => {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [books, setBooks] = useState<Book[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);
  const [genres, setGenres] = useState<Genre[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [formData, setFormData] = useState<CreateBookRequest>({
    title: '',
    authorId: 0,
    genreIds: [],
    publicationYear: undefined,
    coverImageUrl: '',
    shortDescription: '',
  });

  useEffect(() => {
    if (!isAdmin) {
      navigate('/');
      return;
    }
    loadData();
  }, [isAdmin, navigate]);

  const loadData = async () => {
    setLoading(true);
    try {
      const [booksData, authorsData, genresData] = await Promise.all([
        booksApi.search({ page: 0, size: 1000 }),
        authorsApi.getAll(),
        genresApi.getAll(),
      ]);
      setBooks(booksData.content);
      setAuthors(authorsData);
      setGenres(genresData);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Помилка завантаження');
    } finally {
      setLoading(false);
    }
  };

  const handleOpen = (book?: Book) => {
    if (book) {
      setEditingBook(book);
      setFormData({
        title: book.title,
        authorId: book.author.id,
        genreIds: book.genres.map((g) => g.id),
        publicationYear: book.publicationYear,
        coverImageUrl: book.coverImageUrl || '',
        shortDescription: book.shortDescription || '',
      });
    } else {
      setEditingBook(null);
      setFormData({
        title: '',
        authorId: 0,
        genreIds: [],
        publicationYear: undefined,
        coverImageUrl: '',
        shortDescription: '',
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingBook(null);
  };

  const handleSubmit = async () => {
    try {
      if (editingBook) {
        await booksApi.update(editingBook.id, formData);
      } else {
        await booksApi.create(formData);
      }
      handleClose();
      loadData();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Помилка');
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Ви впевнені, що хочете видалити цю книгу?')) {
      return;
    }
    try {
      await booksApi.delete(id);
      loadData();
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
          Управління книгами
        </Typography>
        <Button variant="contained" startIcon={<Add />} onClick={() => handleOpen()}>
          Додати книгу
        </Button>
      </Box>
      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>Назва</TableCell>
              <TableCell>Автор</TableCell>
              <TableCell>Жанри</TableCell>
              <TableCell>Рік</TableCell>
              <TableCell>Дії</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {books.map((book) => (
              <TableRow key={book.id}>
                <TableCell>{book.title}</TableCell>
                <TableCell>{book.author.fullName}</TableCell>
                <TableCell>
                  {book.genres.map((genre) => (
                    <Chip key={genre.id} label={genre.name} size="small" sx={{ mr: 0.5 }} />
                  ))}
                </TableCell>
                <TableCell>{book.publicationYear || '-'}</TableCell>
                <TableCell>
                  <IconButton onClick={() => handleOpen(book)}>
                    <Edit />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(book.id)} color="error">
                    <Delete />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogTitle>{editingBook ? 'Редагувати книгу' : 'Додати книгу'}</DialogTitle>
        <DialogContent>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, pt: 2 }}>
            <TextField
              label="Назва"
              fullWidth
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
            />
            <FormControl fullWidth required>
              <InputLabel>Автор</InputLabel>
              <Select
                value={formData.authorId}
                label="Автор"
                onChange={(e) => setFormData({ ...formData, authorId: Number(e.target.value) })}
              >
                {authors.map((author) => (
                  <MenuItem key={author.id} value={author.id}>
                    {author.fullName}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <InputLabel>Жанри</InputLabel>
              <Select
                multiple
                value={formData.genreIds}
                label="Жанри"
                onChange={(e) => setFormData({ ...formData, genreIds: e.target.value as number[] })}
              >
                {genres.map((genre) => (
                  <MenuItem key={genre.id} value={genre.id}>
                    {genre.name}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Рік видання"
              type="number"
              fullWidth
              value={formData.publicationYear || ''}
              onChange={(e) => setFormData({ ...formData, publicationYear: Number(e.target.value) || undefined })}
            />
            <TextField
              label="URL зображення"
              fullWidth
              value={formData.coverImageUrl}
              onChange={(e) => setFormData({ ...formData, coverImageUrl: e.target.value })}
            />
            <TextField
              label="Опис"
              fullWidth
              multiline
              rows={4}
              value={formData.shortDescription}
              onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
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



