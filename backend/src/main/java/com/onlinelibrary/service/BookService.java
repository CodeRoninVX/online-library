package com.onlinelibrary.service;

import com.onlinelibrary.dto.BookDto;
import com.onlinelibrary.dto.CreateBookRequest;
import com.onlinelibrary.dto.PageResponse;
import com.onlinelibrary.entity.Author;
import com.onlinelibrary.entity.Book;
import com.onlinelibrary.entity.Genre;
import com.onlinelibrary.entity.Review;
import com.onlinelibrary.repository.AuthorRepository;
import com.onlinelibrary.repository.BookRepository;
import com.onlinelibrary.repository.GenreRepository;
import com.onlinelibrary.repository.ReviewRepository;
import com.onlinelibrary.util.Mapper;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BookService {
    private final BookRepository bookRepository;
    private final AuthorRepository authorRepository;
    private final GenreRepository genreRepository;
    private final ReviewRepository reviewRepository;
    
    public PageResponse<BookDto> searchBooks(String title, String authorName, Long genreId, int page, int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Book> bookPage = bookRepository.findAll(pageable);
        
        List<BookDto> content = bookPage.getContent().stream()
            .map(book -> {
                List<Review> reviews = reviewRepository.findByBookIdOrderByCreatedAtDesc(book.getId());
                Double avgRating = reviews.isEmpty() ? null : 
                    reviews.stream().mapToInt(Review::getRating).average().orElse(0.0);
                return Mapper.toDto(book, avgRating);
            })
            .collect(Collectors.toList());
        
        return new PageResponse<>(
            content,
            bookPage.getNumber(),
            bookPage.getSize(),
            bookPage.getTotalElements(),
            bookPage.getTotalPages()
        );
    }
    
    public BookDto getBookById(Long id) {
        Book book = bookRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Книгу не знайдено"));
        List<Review> reviews = reviewRepository.findByBookIdOrderByCreatedAtDesc(id);
        Double avgRating = reviews.isEmpty() ? null : 
            reviews.stream().mapToInt(Review::getRating).average().orElse(0.0);
        return Mapper.toDto(book, avgRating);
    }
    
    @Transactional
    public BookDto createBook(CreateBookRequest request) {
        Author author = authorRepository.findById(request.getAuthorId())
            .orElseThrow(() -> new RuntimeException("Автора не знайдено"));
        
        Book book = new Book();
        book.setTitle(request.getTitle());
        book.setAuthor(author);
        book.setPublicationYear(request.getPublicationYear());
        book.setCoverImageUrl(request.getCoverImageUrl());
        book.setShortDescription(request.getShortDescription());
        
        if (request.getGenreIds() != null && !request.getGenreIds().isEmpty()) {
            List<Genre> genres = genreRepository.findAllById(request.getGenreIds());
            book.setGenres(genres);
        }
        
        book = bookRepository.save(book);
        return Mapper.toDto(book);
    }
    
    @Transactional
    public BookDto updateBook(Long id, CreateBookRequest request) {
        Book book = bookRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Книгу не знайдено"));
        
        Author author = authorRepository.findById(request.getAuthorId())
            .orElseThrow(() -> new RuntimeException("Автора не знайдено"));
        
        book.setTitle(request.getTitle());
        book.setAuthor(author);
        book.setPublicationYear(request.getPublicationYear());
        book.setCoverImageUrl(request.getCoverImageUrl());
        book.setShortDescription(request.getShortDescription());
        
        if (request.getGenreIds() != null) {
            List<Genre> genres = genreRepository.findAllById(request.getGenreIds());
            book.setGenres(genres);
        }
        
        book = bookRepository.save(book);
        return Mapper.toDto(book);
    }
    
    @Transactional
    public void deleteBook(Long id) {
        if (!bookRepository.existsById(id)) {
            throw new RuntimeException("Книгу не знайдено");
        }
        bookRepository.deleteById(id);
    }
}

