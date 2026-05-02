package com.fintech.dashboard.controller;

import com.fintech.dashboard.model.Account;
import com.fintech.dashboard.model.Transaction;
import com.fintech.dashboard.service.FinanceService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class FinanceController {

    private final FinanceService financeService;

    public FinanceController(FinanceService financeService) {
        this.financeService = financeService;
    }

    @GetMapping("/accounts")
    public List<Account> getAccounts() {
        return financeService.getAccounts();
    }

    @GetMapping("/transactions")
    public List<Transaction> getTransactions(@RequestParam(required = false) Long accountId) {
        return accountId != null
            ? financeService.getTransactionsByAccount(accountId)
            : financeService.getTransactions();
    }

    @PostMapping("/transactions")
    public ResponseEntity<Transaction> addTransaction(@RequestBody Transaction transaction) {
        return ResponseEntity.ok(financeService.addTransaction(transaction));
    }

    @GetMapping("/summary")
    public Map<String, BigDecimal> getSummary() {
        return financeService.getSpendingSummary();
    }
}
