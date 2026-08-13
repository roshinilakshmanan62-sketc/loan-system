package com.loan.management.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.loan.management.entity.Loan;
import com.loan.management.service.LoanService;

@RestController
@RequestMapping("/api/loans")
@CrossOrigin(origins = "http://localhost:5173")
public class LoanController {

    private final LoanService loanService;

    public LoanController(LoanService loanService) {
        this.loanService = loanService;
    }

    // =========================
    // Apply Loan
    // =========================
    @PostMapping
    public ResponseEntity<?> applyLoan(
            @RequestBody Loan loan,
            @RequestParam Long userId) {

        try {

            Loan savedLoan =
                    loanService.applyLoan(loan, userId);

            return ResponseEntity.ok(savedLoan);

        } catch (RuntimeException e) {

            return ResponseEntity
                    .badRequest()
                    .body(e.getMessage());
        }
    }

    // =========================
    // Get All Loans
    // =========================
    @GetMapping
    public ResponseEntity<List<Loan>> getAllLoans() {

        return ResponseEntity.ok(
                loanService.getAllLoans()
        );
    }

    // =========================
    // Get Loan By ID
    // =========================
    @GetMapping("/{id}")
    public ResponseEntity<?> getLoanById(
            @PathVariable Long id) {

        try {

            Loan loan =
                    loanService.getLoanById(id);

            return ResponseEntity.ok(loan);

        } catch (RuntimeException e) {

            return ResponseEntity
                    .notFound()
                    .build();
        }
    }

    // =========================
    // Approve / Reject Loan
    // =========================
    @PutMapping("/{id}/status")
    public ResponseEntity<?> updateLoanStatus(
            @PathVariable Long id,
            @RequestParam String status) {

        try {

            Loan updatedLoan =
                    loanService.updateLoanStatus(
                            id,
                            status
                    );

            return ResponseEntity.ok(updatedLoan);

        } catch (RuntimeException e) {

            return ResponseEntity
                    .badRequest()
                    .body(e.getMessage());
        }
    }
}