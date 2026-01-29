package com.example.LibraryProject.repository;

import com.example.LibraryProject.model.Loan;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LoanRepository extends JpaRepository<Loan,Integer> {
    List<Loan> findByUserId(Integer userId);

    long countByUserIdAndStatus(Integer userId, Loan.LoanStatus status);

    boolean existsByBookIdAndStatus(Integer bookId, Loan.LoanStatus status);
}
