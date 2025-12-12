package com.onlinelibrary.util;

import com.onlinelibrary.dto.AuthorDto;
import com.onlinelibrary.dto.BookDto;
import com.onlinelibrary.dto.FavoriteDto;
import com.onlinelibrary.dto.GenreDto;
import com.onlinelibrary.entity.Author;
import com.onlinelibrary.entity.Book;
import com.onlinelibrary.entity.Favorite;
import com.onlinelibrary.entity.Genre;
import com.onlinelibrary.entity.Review;

import java.util.List;
import java.util.stream.Collectors;

public class Mapper {
    public static AuthorDto toDto(Author author) {
        if (author == null) return null;
        return new AuthorDto(
            author.getId(),
            author.getFullName(),
            author.getBio(),
            author.getCountry(),
            author.getBirthYear()
        );
    }
    
    public static GenreDto toDto(Genre genre) {
        if (genre == null) return null;
        return new GenreDto(
            genre.getId(),
            genre.getName(),
            genre.getDescription()
        );
    }
    
    public static BookDto toDto(Book book) {
        return toDto(book, null);
    }
    
    public static BookDto toDto(Book book, Double averageRating) {
        if (book == null) return null;
        return new BookDto(
            book.getId(),
            book.getTitle(),
            toDto(book.getAuthor()),
            book.getGenres().stream().map(Mapper::toDto).collect(Collectors.toList()),
            book.getPublicationYear(),
            book.getCoverImageUrl(),
            book.getShortDescription(),
            book.getCreatedAt(),
            averageRating
        );
    }
    
    public static FavoriteDto toDto(Favorite favorite) {
        if (favorite == null) return null;
        return new FavoriteDto(
            favorite.getId(),
            toDto(favorite.getBook()),
            favorite.getCreatedAt()
        );
    }
}

