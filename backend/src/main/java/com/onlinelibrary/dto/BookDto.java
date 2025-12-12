package com.onlinelibrary.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class BookDto {
    private Long id;
    private String title;
    private AuthorDto author;
    private List<GenreDto> genres = new ArrayList<>();
    private Integer publicationYear;
    private String coverImageUrl;
    private String shortDescription;
    private LocalDateTime createdAt;
    private Double averageRating;
}

