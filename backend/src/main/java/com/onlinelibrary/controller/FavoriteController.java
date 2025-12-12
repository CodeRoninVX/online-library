package com.onlinelibrary.controller;

import com.onlinelibrary.dto.FavoriteDto;
import com.onlinelibrary.service.FavoriteService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/favorites")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
@PreAuthorize("hasRole('USER')")
public class FavoriteController {
    private final FavoriteService favoriteService;
    
    @GetMapping
    public ResponseEntity<List<FavoriteDto>> getUserFavorites(Authentication authentication) {
        String userEmail = authentication.getName();
        List<FavoriteDto> favorites = favoriteService.getUserFavorites(userEmail);
        return ResponseEntity.ok(favorites);
    }
    
    @PostMapping("/{bookId}")
    public ResponseEntity<FavoriteDto> addFavorite(@PathVariable Long bookId, Authentication authentication) {
        String userEmail = authentication.getName();
        FavoriteDto favorite = favoriteService.addFavorite(userEmail, bookId);
        return ResponseEntity.ok(favorite);
    }
    
    @DeleteMapping("/{bookId}")
    public ResponseEntity<Void> removeFavorite(@PathVariable Long bookId, Authentication authentication) {
        String userEmail = authentication.getName();
        favoriteService.removeFavorite(userEmail, bookId);
        return ResponseEntity.noContent().build();
    }
    
    @GetMapping("/check/{bookId}")
    public ResponseEntity<Boolean> isFavorite(@PathVariable Long bookId, Authentication authentication) {
        String userEmail = authentication.getName();
        boolean isFavorite = favoriteService.isFavorite(userEmail, bookId);
        return ResponseEntity.ok(isFavorite);
    }
}



