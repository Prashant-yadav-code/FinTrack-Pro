package com.fintrackpro.expense.controller;

import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.fintrackpro.expense.dto.ExpenseRequestDto;
import com.fintrackpro.expense.dto.ExpenseResponseDto;
import com.fintrackpro.expense.service.ExpenseService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/expenses")
@RequiredArgsConstructor
public class ExpenseController {

	private final ExpenseService expenseService;

	// ✅ CREATE EXPENSE
	@PostMapping
	@PreAuthorize("hasRole('CUSTOMER')")
	public ResponseEntity<ExpenseResponseDto> addExpense(@RequestBody ExpenseRequestDto request) {
		ExpenseResponseDto response = expenseService.addExpense(request);
		return ResponseEntity.status(HttpStatus.CREATED).body(response);
	}

	/*
	 * // ✅ GET USER EXPENSES
	 * 
	 * @GetMapping
	 * 
	 * @PreAuthorize("hasRole('CUSTOMER')") public
	 * ResponseEntity<List<ExpenseResponseDto>> getUserExpenses() {
	 * List<ExpenseResponseDto> response = expenseService.getUserExpenses(); return
	 * ResponseEntity.ok(response); }
	 */

	@GetMapping
	public ResponseEntity<Page<ExpenseResponseDto>> getUserExpenses(@RequestParam(defaultValue = "0") int page,
			@RequestParam(defaultValue = "5") int size, @RequestParam(defaultValue = "date") String sortBy,
			@RequestParam(required = false) Double amount, // ✅ NUMBER
			@RequestParam(required = false) String category, @RequestParam(required = false) String month) {
		return ResponseEntity.ok(expenseService.getExpenses(page, size, sortBy, amount, category, month));
	}

	// ✅ DELETE EXPENSE
	@DeleteMapping("/{id}")
	@PreAuthorize("hasRole('CUSTOMER')")
	public ResponseEntity<Void> deleteExpense(@PathVariable Long id) {
		expenseService.deleteExpense(id);
		return ResponseEntity.noContent().build();
	}

	// ✅ UPDATE EXPENSE
	@PutMapping("/{id}")
	@PreAuthorize("hasRole('CUSTOMER')")
	public ResponseEntity<ExpenseResponseDto> updateExpense(@PathVariable Long id,
			@RequestBody ExpenseRequestDto request) {

		ExpenseResponseDto response = expenseService.updateExpense(id, request);

		return ResponseEntity.ok(response);
	}

}
