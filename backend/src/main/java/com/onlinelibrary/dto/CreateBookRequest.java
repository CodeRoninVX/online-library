package com.onlinelibrary.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.util.ArrayList;
import java.util.List;

@Data
public class CreateBookRequest {
    @NotBlank(message = "Назва не може бути порожньою")
    private String title;
    
    @NotNull(message = "Автор обов'язковий")
    private Long authorId;
    
    private List<Long> genreIds = new ArrayList<>();
    
    private Integer publicationYear;
    
    private String coverImageUrl;
    
    private String shortDescription;
}



