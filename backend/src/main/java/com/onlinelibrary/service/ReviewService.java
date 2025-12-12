package com.onlinelibrary.service;

import com.onlinelibrary.dto.ReviewRequestDto;
import com.onlinelibrary.dto.ReviewResponseDto;
import com.onlinelibrary.entity.Book;
import com.onlinelibrary.entity.Review;
import com.onlinelibrary.repository.BookRepository;
import com.onlinelibrary.repository.ReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ReviewService {
    private final ReviewRepository reviewRepository;
    private final BookRepository bookRepository;
    
    public List<ReviewResponseDto> getReviewsForBook(Long bookId) {
        return reviewRepository.findByBookIdOrderByCreatedAtDesc(bookId).stream()
            .map(this::toDto)
            .collect(Collectors.toList());
    }
    
    @Transactional
    public ReviewResponseDto addReview(Long bookId, String userEmail, ReviewRequestDto request) {
        Book book = bookRepository.findById(bookId)
            .orElseThrow(() -> new RuntimeException("Книгу не знайдено"));
        
        if (request.getRating() < 1 || request.getRating() > 5) {
            throw new RuntimeException("Рейтинг повинен бути від 1 до 5");
        }
        
        Review review = new Review();
        review.setBook(book);
        review.setUserEmail(userEmail);
        review.setRating(request.getRating());
        review.setComment(request.getComment());
        
        review = reviewRepository.save(review);
        return toDto(review);
    }
    
    public Double getAverageRating(Long bookId) {
        List<Review> reviews = reviewRepository.findByBookIdOrderByCreatedAtDesc(bookId);
        if (reviews.isEmpty()) {
            return null;
        }
        return reviews.stream()
            .mapToInt(Review::getRating)
            .average()
            .orElse(0.0);
    }
    
    private ReviewResponseDto toDto(Review review) {
        return new ReviewResponseDto(
            review.getId(),
            review.getBook().getId(),
            review.getUserEmail(),
            review.getRating(),
            review.getComment(),
            review.getCreatedAt()
        );
    }
}



