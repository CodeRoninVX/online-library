package com.onlinelibrary.service;

import com.onlinelibrary.dto.CreateGenreRequest;
import com.onlinelibrary.dto.GenreDto;
import com.onlinelibrary.entity.Genre;
import com.onlinelibrary.repository.GenreRepository;
import com.onlinelibrary.util.Mapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class GenreService {
    private final GenreRepository genreRepository;
    
    public List<GenreDto> getAllGenres() {
        return genreRepository.findAll().stream()
            .map(Mapper::toDto)
            .collect(Collectors.toList());
    }
    
    public GenreDto getGenreById(Long id) {
        Genre genre = genreRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Жанр не знайдено"));
        return Mapper.toDto(genre);
    }
    
    @Transactional
    public GenreDto createGenre(CreateGenreRequest request) {
        if (genreRepository.findByName(request.getName()).isPresent()) {
            throw new RuntimeException("Жанр з такою назвою вже існує");
        }
        
        Genre genre = new Genre();
        genre.setName(request.getName());
        genre.setDescription(request.getDescription());
        
        genre = genreRepository.save(genre);
        return Mapper.toDto(genre);
    }
    
    @Transactional
    public GenreDto updateGenre(Long id, CreateGenreRequest request) {
        Genre genre = genreRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Жанр не знайдено"));
        
        if (!genre.getName().equals(request.getName())) {
            if (genreRepository.findByName(request.getName()).isPresent()) {
                throw new RuntimeException("Жанр з такою назвою вже існує");
            }
        }
        
        genre.setName(request.getName());
        genre.setDescription(request.getDescription());
        
        genre = genreRepository.save(genre);
        return Mapper.toDto(genre);
    }
    
    @Transactional
    public void deleteGenre(Long id) {
        Genre genre = genreRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Жанр не знайдено"));
        
        if (!genre.getBooks().isEmpty()) {
            throw new RuntimeException("Неможливо видалити жанр, оскільки він використовується в книгах");
        }
        
        genreRepository.deleteById(id);
    }
}



