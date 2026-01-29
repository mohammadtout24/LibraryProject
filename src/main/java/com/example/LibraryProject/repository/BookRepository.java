package com.example.LibraryProject.repository;

import com.example.LibraryProject.model.Book;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BookRepository extends JpaRepository<Book,Integer> {
    List<Book> findByCategory(String category);
    List<Book> findByTitle(String title);
}
