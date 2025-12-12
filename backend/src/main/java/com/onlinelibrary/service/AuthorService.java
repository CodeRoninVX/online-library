package com.onlinelibrary.service;

import com.onlinelibrary.dto.AuthorDto;
import com.onlinelibrary.dto.CreateAuthorRequest;
import com.onlinelibrary.entity.Author;
import com.onlinelibrary.repository.AuthorRepository;
import com.onlinelibrary.util.Mapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class AuthorService {
    private final AuthorRepository authorRepository;
    
    public List<AuthorDto> getAllAuthors() {
        return authorRepository.findAll().stream()
            .map(Mapper::toDto)
            .collect(Collectors.toList());
    }
    
    public AuthorDto getAuthorById(Long id) {
        Author author = authorRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Автора не знайдено"));
        return Mapper.toDto(author);
    }
    
    @Transactional
    public AuthorDto createAuthor(CreateAuthorRequest request) {
        Author author = new Author();
        author.setFullName(request.getFullName());
        author.setBio(request.getBio());
        author.setCountry(request.getCountry());
        author.setBirthYear(request.getBirthYear());
        
        author = authorRepository.save(author);
        return Mapper.toDto(author);
    }
    
    @Transactional
    public AuthorDto updateAuthor(Long id, CreateAuthorRequest request) {
        Author author = authorRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Автора не знайдено"));
        
        author.setFullName(request.getFullName());
        author.setBio(request.getBio());
        author.setCountry(request.getCountry());
        author.setBirthYear(request.getBirthYear());
        
        author = authorRepository.save(author);
        return Mapper.toDto(author);
    }
    
    @Transactional
    public void deleteAuthor(Long id) {
        Author author = authorRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Автора не знайдено"));
        
        if (!author.getBooks().isEmpty()) {
            throw new RuntimeException("Неможливо видалити автора, оскільки у нього є книги");
        }
        
        authorRepository.deleteById(id);
    }
}



