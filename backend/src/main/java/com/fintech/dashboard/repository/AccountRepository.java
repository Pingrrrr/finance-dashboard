package com.fintech.dashboard.repository;

import com.fintech.dashboard.model.Account;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AccountRepository extends JpaRepository<Account, Long> {}
