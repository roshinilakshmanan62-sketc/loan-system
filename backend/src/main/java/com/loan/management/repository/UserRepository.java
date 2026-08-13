package com.loan.management.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.loan.management.entity.User;

public interface UserRepository
        extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);
}