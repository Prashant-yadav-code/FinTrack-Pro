package com.fintrackpro.expense.repository;

import java.time.LocalDate;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.fintrackpro.auth.entity.User;
import com.fintrackpro.expense.entity.Expense;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {

	// ✅ Pagination + Sorting (no filter)
	Page<Expense> findByUser(User user, Pageable pageable);

	// ✅ Filtering (date range only)
	Page<Expense> findByUserAndDateBetween(User user, LocalDate startDate, LocalDate endDate, Pageable pageable);

	// 🔥🔥🔥 MAIN FILTER QUERY (ADD THIS)
	@Query("""
			    SELECT e FROM Expense e
			    WHERE e.user = :user

			    AND (
			        :amount IS NULL OR e.amount = :amount
			    )

			    AND (
			        :category IS NULL OR LOWER(e.category) = LOWER(:category)
			    )

			    AND (
			        :startDate IS NULL OR e.date >= :startDate
			    )
			    AND (
			        :endDate IS NULL OR e.date <= :endDate
			    )
			""")
	Page<Expense> filterExpenses(@Param("user") User user, @Param("amount") Double amount,
			@Param("category") String category, @Param("startDate") LocalDate startDate,
			@Param("endDate") LocalDate endDate, Pageable pageable);

	// ✅ Used in Budget module (DON'T TOUCH)
	@Query("""
				SELECT COALESCE(SUM(e.amount), 0)
				FROM Expense e
				WHERE e.user = :user
				  AND e.category = :category
				  AND e.date BETWEEN :startDate AND :endDate
			""")
	Double getTotalExpenseByCategoryAndMonth(@Param("user") User user, @Param("category") String category,
			@Param("startDate") LocalDate startDate, @Param("endDate") LocalDate endDate);

	// ✅ Total expense (analytics)
	@Query("""
				SELECT COALESCE(SUM(e.amount), 0)
				FROM Expense e
				WHERE e.user = :user
				  AND e.date BETWEEN :startDate AND :endDate
			""")
	Double getTotalExpense(User user, LocalDate startDate, LocalDate endDate);

	// ✅ Category breakdown (analytics)
	@Query("""
				SELECT e.category, COALESCE(SUM(e.amount), 0)
				FROM Expense e
				WHERE e.user = :user
				  AND e.date BETWEEN :startDate AND :endDate
				GROUP BY e.category
			""")
	List<Object[]> getCategoryWiseExpense(User user, LocalDate startDate, LocalDate endDate);
}