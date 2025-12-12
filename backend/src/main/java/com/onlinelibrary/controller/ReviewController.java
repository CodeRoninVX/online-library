package com.onlinelibrary.controller;

import com.onlinelibrary.dto.ReviewRequestDto;
import com.onlinelibrary.dto.ReviewResponseDto;
import com.onlinelibrary.service.ReviewService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/books/{bookId}/reviews")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ReviewController {
    private final ReviewService reviewService;
    
    @GetMapping
    public ResponseEntity<List<ReviewResponseDto>> getReviewsForBook(@PathVariable Long bookId) {
        List<ReviewResponseDto> reviews = reviewService.getReviewsForBook(bookId);
        return ResponseEntity.ok(reviews);
    }
    
    @PostMapping
    public ResponseEntity<ReviewResponseDto> addReview(
            @PathVariable Long bookId,
            @Valid @RequestBody ReviewRequestDto request,
            Authentication authentication) {
        if (authentication == null || authentication.getName() == null) {
            throw new RuntimeException("Необхідна авторизація для додавання відгуку");
        }
        String userEmail = authentication.getName();
        ReviewResponseDto review = reviewService.addReview(bookId, userEmail, request);
        return ResponseEntity.ok(review);
    }
}



