package com.fintech.dashboard.repository;

import com.fintech.dashboard.model.Transaction;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TransactionRepository extends JpaRepository<Transaction, Long> {
    List<Transaction> findByAccount_IdOrderByDateDesc(Long accountId);
    List<Transaction> findAllByOrderByDateDesc();
}
