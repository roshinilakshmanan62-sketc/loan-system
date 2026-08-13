package com.loan.management.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.loan.management.entity.Loan;

public interface LoanRepository extends JpaRepository<Loan, Long> {
}