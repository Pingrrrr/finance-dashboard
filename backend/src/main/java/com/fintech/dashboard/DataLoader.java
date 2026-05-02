package com.fintech.dashboard;

import com.fintech.dashboard.model.Account;
import com.fintech.dashboard.model.Transaction;
import com.fintech.dashboard.repository.AccountRepository;
import com.fintech.dashboard.repository.TransactionRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;

@Component
public class DataLoader implements CommandLineRunner {

    private final AccountRepository accountRepository;
    private final TransactionRepository transactionRepository;

    public DataLoader(AccountRepository accountRepository, TransactionRepository transactionRepository) {
        this.accountRepository = accountRepository;
        this.transactionRepository = transactionRepository;
    }

    @Override
    public void run(String... args) {
        Account checking = accountRepository.save(new Account("Barclays Current Account", "CURRENT", new BigDecimal("5240.00")));
        Account savings  = accountRepository.save(new Account("Nationwide Savings Account", "SAVINGS", new BigDecimal("12500.00")));
        Account credit   = accountRepository.save(new Account("HSBC Credit Card", "CREDIT", new BigDecimal("-850.00")));

        save(checking, "Monthly Salary",    "5000.00", "INCOME",  "Salary",        "2026-04-01");
        save(checking, "Rent Payment",      "1500.00", "EXPENSE", "Housing",       "2026-04-02");
        save(checking, "Tesco",              "120.50", "EXPENSE", "Food",          "2026-04-03");
        save(credit,   "Netflix",             "15.99", "EXPENSE", "Entertainment", "2026-04-04");
        save(checking, "BP Petrol",           "45.00", "EXPENSE", "Transport",     "2026-04-05");
        save(credit,   "Dishoom",             "62.00", "EXPENSE", "Food",          "2026-04-06");
        save(savings,  "Interest Earned",     "25.00", "INCOME",  "Interest",      "2026-04-07");
        save(checking, "British Gas",         "85.00", "EXPENSE", "Utilities",     "2026-04-08");
        save(credit,   "Amazon Purchase",    "120.00", "EXPENSE", "Shopping",      "2026-04-09");
        save(checking, "Freelance Invoice",  "800.00", "INCOME",  "Freelance",     "2026-04-10");
        save(checking, "NHS Prescription",     "9.90", "EXPENSE", "Healthcare",    "2026-04-12");
        save(credit,   "PureGym Membership",  "30.00", "EXPENSE", "Health",        "2026-04-15");
    }

    private void save(Account account, String desc, String amount, String type, String category, String date) {
        Transaction t = new Transaction();
        t.setAccount(account);
        t.setDescription(desc);
        t.setAmount(new BigDecimal(amount));
        t.setType(type);
        t.setCategory(category);
        t.setDate(LocalDate.parse(date));
        transactionRepository.save(t);
    }
}
