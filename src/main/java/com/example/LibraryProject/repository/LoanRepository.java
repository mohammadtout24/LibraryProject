package com.example.LibraryProject.repository;

import com.example.LibraryProject.model.Loan;
import jakarta.transaction.Transactional;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;

import java.util.List;

public interface LoanRepository extends JpaRepository<Loan,Integer> {
    List<Loan> findByUserId(Integer userId);

    long countByUserIdAndStatus(Integer userId, Loan.LoanStatus status);

    boolean existsByBookIdAndStatus(Integer bookId, Loan.LoanStatus status);

    @Modifying
    @Transactional
    void deleteByUserId(Integer userId);
}
