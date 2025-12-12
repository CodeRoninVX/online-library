package com.onlinelibrary.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class ReviewRequestDto {
    @NotNull(message = "Рейтинг обов'язковий")
    @Min(value = 1, message = "Рейтинг повинен бути від 1 до 5")
    @Max(value = 5, message = "Рейтинг повинен бути від 1 до 5")
    private Integer rating;
    
    @Size(max = 1000, message = "Коментар не може перевищувати 1000 символів")
    private String comment;
}



