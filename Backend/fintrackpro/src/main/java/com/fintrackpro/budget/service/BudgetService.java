package com.fintrackpro.budget.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.fintrackpro.auth.entity.User;
import com.fintrackpro.auth.repository.UserRepository;
import com.fintrackpro.budget.dto.BudgetRequestDto;
import com.fintrackpro.budget.dto.BudgetResponseDto;
import com.fintrackpro.budget.entity.Budget;
import com.fintrackpro.budget.repository.BudgetRepository;
import com.fintrackpro.common.exception.AlreadyExistsException;
import com.fintrackpro.common.exception.UserNotFoundException;
import com.fintrackpro.expense.repository.ExpenseRepository;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class BudgetService {

	private final BudgetRepository budgetRepository;
	private final UserRepository userRepository;
	private final ExpenseRepository expenseRepository;

	// ✅ Get Logged-in User
	private User getLoggedInUser() {
		String email = SecurityContextHolder.getContext().getAuthentication().getName();

		return userRepository.findByEmail(email).orElseThrow(() -> new UserNotFoundException("User not found"));
	}

	// convert entity to dto
	private BudgetResponseDto mapToResponse(Budget budget) {
		return BudgetResponseDto.builder().id(budget.getId()).category(budget.getCategory()).amount(budget.getAmount())
				.month(budget.getMonth()).build();
	}

	public BudgetResponseDto createBudget(@Valid BudgetRequestDto request) {
		try {
			// 🔐 1. Get logged-in user
			User user = getLoggedInUser();

			// 🔥 2. Normalize category (avoid "Food" vs "food")
			String category = request.getCategory().trim().toLowerCase();

			// 🔥 3. Duplicate check (business logic)
			budgetRepository.findByUserAndCategoryAndMonth(user, category, request.getMonth()).ifPresent(b -> {
				throw new AlreadyExistsException("Budget already exists for this category and month");
			});
			// 🏗️ 4. Create entity
			Budget budget = Budget.builder().category(category).amount(request.getAmount()).month(request.getMonth())
					.createdAt(LocalDateTime.now()).user(user).build();

			// 💾 5. Save
			Budget saved = budgetRepository.save(budget);

			// 🔄 6. Return DTO
			return mapToResponse(saved);

		} catch (DataIntegrityViolationException e) {
			// 🔥 DB-level protection
			throw new AlreadyExistsException("Duplicate budget not allowed");
		}
	}

	Map<String, Double> spentCache = new HashMap<>();

	public List<BudgetResponseDto> getUserBudgets(String month) {

		User user = getLoggedInUser();

		List<Budget> budgets;

		if (month != null && !month.isEmpty()) {
			budgets = budgetRepository.findByUserAndMonth(user, month);
		} else {
			budgets = budgetRepository.findByUser(user);
		}

		return budgets.stream().map(budget -> {

			LocalDate startDate = LocalDate.parse(budget.getMonth() + "-01");
			LocalDate endDate = startDate.withDayOfMonth(startDate.lengthOfMonth());

			Double spent = expenseRepository.getTotalExpenseByCategoryAndMonth(user, budget.getCategory(), startDate,
					endDate);

			if (spent == null)
				spent = 0.0;

			Double remaining = budget.getAmount() - spent;

			return BudgetResponseDto.builder().id(budget.getId()).category(budget.getCategory())
					.amount(budget.getAmount()).month(budget.getMonth()).spent(spent).remaining(remaining).build();

		}).toList();
	}
}
