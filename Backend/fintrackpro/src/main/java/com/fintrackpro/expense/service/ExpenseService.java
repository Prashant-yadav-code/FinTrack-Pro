package com.fintrackpro.expense.service;

import java.time.LocalDate;
import java.time.LocalDateTime;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.fintrackpro.auth.entity.User;
import com.fintrackpro.auth.repository.UserRepository;
import com.fintrackpro.common.exception.ResourceNotFoundException;
import com.fintrackpro.common.exception.UnauthorizedException;
import com.fintrackpro.common.exception.UserNotFoundException;
import com.fintrackpro.expense.dto.ExpenseRequestDto;
import com.fintrackpro.expense.dto.ExpenseResponseDto;
import com.fintrackpro.expense.entity.Expense;
import com.fintrackpro.expense.repository.ExpenseRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ExpenseService {
	private final ExpenseRepository expenseRepository;
	private final UserRepository userRepository;

	// ✅ Convert Entity → DTO
	private ExpenseResponseDto mapToResponse(Expense expense) {
		return ExpenseResponseDto.builder().id(expense.getId()).category(expense.getCategory())
				.amount(expense.getAmount()).description(expense.getDescription()).date(expense.getDate()).build();
	}

	// ✅ Get Logged-in User
	private User getLoggedInUser() {
		String email = SecurityContextHolder.getContext().getAuthentication().getName();

		return userRepository.findByEmail(email).orElseThrow(() -> new UserNotFoundException("User not found"));
	}

	// ✅ ADD EXPENSE
	public ExpenseResponseDto addExpense(ExpenseRequestDto request) {

		User user = getLoggedInUser();

		Expense expense = Expense.builder().category(request.getCategory()).amount(request.getAmount())
				.description(request.getDescription()).date(request.getDate()).createdAt(LocalDateTime.now()).user(user)
				.build();

		Expense saved = expenseRepository.save(expense);

		return mapToResponse(saved);
	}

	/*
	 * // ✅ GET USER EXPENSES public List<ExpenseResponseDto> getUserExpenses() {
	 * 
	 * User user = getLoggedInUser();
	 * 
	 * return
	 * expenseRepository.findByUser(user).stream().map(this::mapToResponse).toList()
	 * ; }
	 */

	// ✅ DELETE EXPENSE
	public void deleteExpense(Long id) {

		User user = getLoggedInUser();

		Expense expense = expenseRepository.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Expense not found"));

		// 🔐 SECURITY CHECK (VERY IMPORTANT)
		if (expense.getUser().getId() != user.getId()) {
			throw new UnauthorizedException("You are not allowed to delete this expense");
		}

		expenseRepository.delete(expense);
	}

	// ✅ UPDATE EXPENSE
	public ExpenseResponseDto updateExpense(Long id, ExpenseRequestDto request) {

		User user = getLoggedInUser();

		Expense expense = expenseRepository.findById(id)
				.orElseThrow(() -> new ResourceNotFoundException("Expense not found"));

		// 🔐 SECURITY CHECK
		if (expense.getUser().getId() != user.getId()) {
			throw new UnauthorizedException("You are not allowed to delete this expense");
		}

		expense.setCategory(request.getCategory());
		expense.setAmount(request.getAmount());
		expense.setDescription(request.getDescription());
		expense.setDate(request.getDate());

		Expense updated = expenseRepository.save(expense);

		return mapToResponse(updated);
	}

	public Page<ExpenseResponseDto> getExpenses(int page, int size, String sortBy, Double amount, String category,
			String month) {

		User user = getLoggedInUser();

		Pageable pageable = PageRequest.of(page, size, Sort.by(sortBy).descending());

		LocalDate startDate = null;
		LocalDate endDate = null;

		// ✅ Month filter
		if (month != null && !month.isEmpty()) {
			startDate = LocalDate.parse(month + "-01");
			endDate = startDate.withDayOfMonth(startDate.lengthOfMonth());
		}

		// ✅ Call repository (correct order)
		Page<Expense> expensePage = expenseRepository.filterExpenses(user, amount, category, startDate, endDate,
				pageable);

		return expensePage.map(this::mapToResponse);
	}
}