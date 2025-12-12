package com.onlinelibrary.repository;

import com.onlinelibrary.entity.Favorite;
import com.onlinelibrary.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface FavoriteRepository extends JpaRepository<Favorite, Long> {
    List<Favorite> findByUserOrderByCreatedAtDesc(User user);
    Optional<Favorite> findByUserAndBookId(User user, Long bookId);
    boolean existsByUserAndBookId(User user, Long bookId);
    void deleteByUserAndBookId(User user, Long bookId);
}



