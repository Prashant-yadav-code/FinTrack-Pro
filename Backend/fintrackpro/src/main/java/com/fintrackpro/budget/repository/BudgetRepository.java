package com.fintrackpro.budget.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.fintrackpro.auth.entity.User;
import com.fintrackpro.budget.entity.Budget;

public interface BudgetRepository extends JpaRepository<Budget, Long> {

	// creating for no duplicates so no same category budget for the same month
	Optional<Budget> findByUserAndCategoryAndMonth(User user, String category, String month);

	List<Budget> findByUser(User user);

	List<Budget> findByUserAndMonth(User user, String month);
}
