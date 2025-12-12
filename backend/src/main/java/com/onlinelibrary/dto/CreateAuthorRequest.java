package com.onlinelibrary.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CreateAuthorRequest {
    @NotBlank(message = "Ім'я автора не може бути порожнім")
    private String fullName;
    
    private String bio;
    
    private String country;
    
    private Integer birthYear;
}



