package com.onlinelibrary.config;

import com.onlinelibrary.entity.Author;
import com.onlinelibrary.entity.Book;
import com.onlinelibrary.entity.Genre;
import com.onlinelibrary.entity.User;
import com.onlinelibrary.repository.AuthorRepository;
import com.onlinelibrary.repository.BookRepository;
import com.onlinelibrary.repository.GenreRepository;
import com.onlinelibrary.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.util.Arrays;
import java.util.List;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {
    private final UserRepository userRepository;
    private final AuthorRepository authorRepository;
    private final GenreRepository genreRepository;
    private final BookRepository bookRepository;
    private final PasswordEncoder passwordEncoder;
    
    @Override
    public void run(String... args) {
        if (userRepository.count() == 0) {
            // Create admin user
            User admin = new User();
            admin.setEmail("admin@library.com");
            admin.setPasswordHash(passwordEncoder.encode("admin123"));
            admin.setRole(User.Role.ADMIN);
            userRepository.save(admin);
            
            // Create regular user
            User user = new User();
            user.setEmail("user@library.com");
            user.setPasswordHash(passwordEncoder.encode("user123"));
            user.setRole(User.Role.USER);
            userRepository.save(user);
        }
        
        if (authorRepository.count() == 0) {
            Author author1 = new Author();
            author1.setFullName("Тарас Шевченко");
            author1.setBio("Великий український поет, письменник, художник");
            author1.setCountry("Україна");
            author1.setBirthYear(1814);
            author1 = authorRepository.save(author1);
            
            Author author2 = new Author();
            author2.setFullName("Леся Українка");
            author2.setBio("Видатна українська поетеса, драматург, публіцист");
            author2.setCountry("Україна");
            author2.setBirthYear(1871);
            author2 = authorRepository.save(author2);
            
            Author author3 = new Author();
            author3.setFullName("Іван Франко");
            author3.setBio("Український письменник, поет, перекладач");
            author3.setCountry("Україна");
            author3.setBirthYear(1856);
            author3 = authorRepository.save(author3);
            
            if (genreRepository.count() == 0) {
                Genre genre1 = new Genre();
                genre1.setName("Поезія");
                genre1.setDescription("Вірші та поетичні твори");
                genre1 = genreRepository.save(genre1);
                
                Genre genre2 = new Genre();
                genre2.setName("Проза");
                genre2.setDescription("Художня проза");
                genre2 = genreRepository.save(genre2);
                
                Genre genre3 = new Genre();
                genre3.setName("Драма");
                genre3.setDescription("Драматичні твори");
                genre3 = genreRepository.save(genre3);
                
                Genre genre4 = new Genre();
                genre4.setName("Історична література");
                genre4.setDescription("Історичні романи та повісті");
                genre4 = genreRepository.save(genre4);
                
                if (bookRepository.count() == 0) {
                    Book book1 = new Book();
                    book1.setTitle("Кобзар");
                    book1.setAuthor(author1);
                    book1.setGenres(Arrays.asList(genre1, genre2));
                    book1.setPublicationYear(1840);
                    book1.setCoverImageUrl("https://via.placeholder.com/300x400?text=Кобзар");
                    book1.setShortDescription("Збірка поетичних творів Тараса Шевченка");
                    bookRepository.save(book1);
                    
                    Book book2 = new Book();
                    book2.setTitle("Лісова пісня");
                    book2.setAuthor(author2);
                    book2.setGenres(Arrays.asList(genre3));
                    book2.setPublicationYear(1911);
                    book2.setCoverImageUrl("https://via.placeholder.com/300x400?text=Лісова+пісня");
                    book2.setShortDescription("Драма-феєрія Лесі Українки");
                    bookRepository.save(book2);
                    
                    Book book3 = new Book();
                    book3.setTitle("Захар Беркут");
                    book3.setAuthor(author3);
                    book3.setGenres(Arrays.asList(genre2, genre4));
                    book3.setPublicationYear(1883);
                    book3.setCoverImageUrl("https://via.placeholder.com/300x400?text=Захар+Беркут");
                    book3.setShortDescription("Історична повість Івана Франка");
                    bookRepository.save(book3);
                }
            }
        }
    }
}



