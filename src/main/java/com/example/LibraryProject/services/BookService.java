package com.example.LibraryProject.services;

import com.example.LibraryProject.exception.ResourceNotFoundException;
import com.example.LibraryProject.model.Book;
import com.example.LibraryProject.repository.BookRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class BookService {

    private final BookRepository bookRepository;

    public BookService(BookRepository bookRepository) {
        this.bookRepository = bookRepository;
    }

    public List<Book> getAllBooks() {
        return bookRepository.findAll();
    }

    public Book getBookById(Integer id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Book not found"));
    }

    public Book addBook(Book book) {
        book.setId(null);
        return bookRepository.save(book);
    }

    public Book updateBook(Integer id, Book updatedBook) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Book not found"));

        book.setTitle(updatedBook.getTitle());
        book.setAuthor(updatedBook.getAuthor());
        book.setCategory(updatedBook.getCategory());
        book.setAvailable(updatedBook.isAvailable());

        return bookRepository.save(book);
    }

    public void deleteBook(Integer id) {
        Book book = bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Book not found"));

        bookRepository.delete(book);
    }

    public List<Book> getByCategory(String category) {
        List<Book> books = bookRepository.findByCategory(category);

        if (books.isEmpty()) {
            throw new ResourceNotFoundException("Category not found");
        }

        return books;
    }
}