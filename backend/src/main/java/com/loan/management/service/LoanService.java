package com.loan.management.service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.stereotype.Service;

import com.loan.management.entity.Loan;
import com.loan.management.entity.User;
import com.loan.management.repository.LoanRepository;
import com.loan.management.repository.UserRepository;

@Service
public class LoanService {

    private final LoanRepository loanRepository;
    private final UserRepository userRepository;

    public LoanService(
            LoanRepository loanRepository,
            UserRepository userRepository) {

        this.loanRepository = loanRepository;
        this.userRepository = userRepository;
    }

    // =========================
    // Apply for Loan
    // =========================
    public Loan applyLoan(Loan loan, Long userId) {

        if (userId == null) {
            throw new RuntimeException("User ID is required");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        // Connect loan with applicant
        loan.setUser(user);

        // Default status
        if (loan.getStatus() == null ||
                loan.getStatus().trim().isEmpty()) {

            loan.setStatus("Pending");
        }

        // Applied date
        if (loan.getDate() == null ||
                loan.getDate().trim().isEmpty()) {

            loan.setDate(LocalDate.now().toString());
        }

        // New loan should not have decision date
        loan.setDecisionDate(null);

        return loanRepository.save(loan);
    }

    // =========================
    // Get all loans
    // =========================
    public List<Loan> getAllLoans() {

        return loanRepository.findAll();
    }

    // =========================
    // Get loan by ID
    // =========================
    public Loan getLoanById(Long id) {

        return loanRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Loan not found"));
    }

    // =========================
    // Approve / Reject Loan
    // =========================
    public Loan updateLoanStatus(
            Long id,
            String status) {

        Loan loan = loanRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Loan not found"));

        // Validate status
        if (!status.equalsIgnoreCase("Approved") &&
                !status.equalsIgnoreCase("Rejected")) {

            throw new RuntimeException(
                    "Status must be Approved or Rejected");
        }

        // Set proper status
        if (status.equalsIgnoreCase("Approved")) {
            loan.setStatus("Approved");
        } else {
            loan.setStatus("Rejected");
        }

        // Set decision date
        loan.setDecisionDate(
                LocalDate.now().toString()
        );

        return loanRepository.save(loan);
    }
}