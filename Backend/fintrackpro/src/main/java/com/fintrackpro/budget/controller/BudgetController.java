package com.fintrackpro.budget.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.fintrackpro.budget.dto.BudgetRequestDto;
import com.fintrackpro.budget.dto.BudgetResponseDto;
import com.fintrackpro.budget.service.BudgetService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/budgets")
@RequiredArgsConstructor
public class BudgetController {
	private final BudgetService budgetService;

	// ✅ CREATE BUDGET
	@PostMapping
	@PreAuthorize("hasRole('CUSTOMER')")
	public ResponseEntity<BudgetResponseDto> createBudget(@Valid @RequestBody BudgetRequestDto request) {

		BudgetResponseDto response = budgetService.createBudget(request);

		return ResponseEntity.status(HttpStatus.CREATED).body(response);
	}

	// ✅ GET USER BUDGETS
	@GetMapping
	@PreAuthorize("hasRole('CUSTOMER')")
	public ResponseEntity<List<BudgetResponseDto>> getBudgets(@RequestParam(required = false) String month) {

		List<BudgetResponseDto> response = budgetService.getUserBudgets(month);

		return ResponseEntity.ok(response);
	}

}
