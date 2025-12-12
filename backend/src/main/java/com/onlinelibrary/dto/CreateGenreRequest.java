package com.onlinelibrary.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CreateGenreRequest {
    @NotBlank(message = "Назва жанру не може бути порожньою")
    private String name;
    
    private String description;
}



