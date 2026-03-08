package com.example.LibraryProject.controllers;

import com.example.LibraryProject.model.Loan;
import com.example.LibraryProject.services.LoanService;
import org.springframework.web.bind.annotation.*;

import java.util.List;
@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/loans")
public class LoanController {

    private final LoanService loanService;

    public LoanController(LoanService loanService) {
        this.loanService = loanService;
    }

    // Borrow book
    @PostMapping("/borrow")
    public Loan borrowBook(@RequestParam Integer bookId,
                           @RequestParam Integer userId) {
        return loanService.borrowBook(bookId, userId);
    }

    // Return book
    @PutMapping("/return/{loanId}")
    public Loan returnBook(@PathVariable Integer loanId) {
        return loanService.returnBook(loanId);
    }

    // Get loans by user
    @GetMapping("/user/{userId}")
    public List<Loan> getUserLoans(@PathVariable Integer userId) {
        return loanService.getUserLoans(userId);
    }

    @GetMapping
    public List<Loan> getAllLoans() {
        return loanService.getAllLoans();
    }
}
