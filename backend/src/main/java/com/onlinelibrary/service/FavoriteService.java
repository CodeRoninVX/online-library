package com.onlinelibrary.service;

import com.onlinelibrary.dto.FavoriteDto;
import com.onlinelibrary.entity.Book;
import com.onlinelibrary.entity.Favorite;
import com.onlinelibrary.entity.User;
import com.onlinelibrary.repository.BookRepository;
import com.onlinelibrary.repository.FavoriteRepository;
import com.onlinelibrary.repository.UserRepository;
import com.onlinelibrary.util.Mapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FavoriteService {
    private final FavoriteRepository favoriteRepository;
    private final UserRepository userRepository;
    private final BookRepository bookRepository;
    
    public List<FavoriteDto> getUserFavorites(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
            .orElseThrow(() -> new RuntimeException("Користувача не знайдено"));
        
        return favoriteRepository.findByUserOrderByCreatedAtDesc(user).stream()
            .map(Mapper::toDto)
            .collect(Collectors.toList());
    }
    
    @Transactional
    public FavoriteDto addFavorite(String userEmail, Long bookId) {
        User user = userRepository.findByEmail(userEmail)
            .orElseThrow(() -> new RuntimeException("Користувача не знайдено"));
        
        Book book = bookRepository.findById(bookId)
            .orElseThrow(() -> new RuntimeException("Книгу не знайдено"));
        
        if (favoriteRepository.existsByUserAndBookId(user, bookId)) {
            throw new RuntimeException("Книга вже додана до обраного");
        }
        
        Favorite favorite = new Favorite();
        favorite.setUser(user);
        favorite.setBook(book);
        
        favorite = favoriteRepository.save(favorite);
        return Mapper.toDto(favorite);
    }
    
    @Transactional
    public void removeFavorite(String userEmail, Long bookId) {
        User user = userRepository.findByEmail(userEmail)
            .orElseThrow(() -> new RuntimeException("Користувача не знайдено"));
        
        if (!favoriteRepository.existsByUserAndBookId(user, bookId)) {
            throw new RuntimeException("Книга не знайдена в обраному");
        }
        
        favoriteRepository.deleteByUserAndBookId(user, bookId);
    }
    
    public boolean isFavorite(String userEmail, Long bookId) {
        User user = userRepository.findByEmail(userEmail)
            .orElseThrow(() -> new RuntimeException("Користувача не знайдено"));
        
        return favoriteRepository.existsByUserAndBookId(user, bookId);
    }
}



