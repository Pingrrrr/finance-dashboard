package com.fintech.dashboard.service;

import com.fintech.dashboard.model.Account;
import com.fintech.dashboard.model.Transaction;
import com.fintech.dashboard.repository.AccountRepository;
import com.fintech.dashboard.repository.TransactionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class FinanceService {

    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;

    public FinanceService(AccountRepository accountRepository, TransactionRepository transactionRepository) {
        this.accountRepository = accountRepository;
        this.transactionRepository = transactionRepository;
    }

    public List<Account> getAccounts() {
        return accountRepository.findAll();
    }

    public List<Transaction> getTransactions() {
        return transactionRepository.findAllByOrderByDateDesc();
    }

    public List<Transaction> getTransactionsByAccount(Long accountId) {
        return transactionRepository.findByAccount_IdOrderByDateDesc(accountId);
    }

    @Transactional
    public Transaction addTransaction(Transaction transaction) {
        Account account = accountRepository.findById(transaction.getAccount().getId())
            .orElseThrow(() -> new RuntimeException("Account not found: " + transaction.getAccount().getId()));

        if ("INCOME".equals(transaction.getType())) {
            account.setBalance(account.getBalance().add(transaction.getAmount()));
        } else {
            account.setBalance(account.getBalance().subtract(transaction.getAmount()));
        }
        accountRepository.save(account);
        transaction.setAccount(account);
        return transactionRepository.save(transaction);
    }

    public Map<String, BigDecimal> getSpendingSummary() {
        return transactionRepository.findAll().stream()
            .filter(t -> "EXPENSE".equals(t.getType()))
            .collect(Collectors.groupingBy(
                Transaction::getCategory,
                Collectors.reducing(BigDecimal.ZERO, Transaction::getAmount, BigDecimal::add)
            ));
    }
}
