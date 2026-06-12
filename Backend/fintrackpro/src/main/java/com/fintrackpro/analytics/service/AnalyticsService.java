package com.fintrackpro.analytics.service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import com.fintrackpro.analytics.dto.CategoryAnalyticsResponse;
import com.fintrackpro.analytics.dto.SummaryResponse;
import com.fintrackpro.auth.entity.User;
import com.fintrackpro.auth.repository.UserRepository;
import com.fintrackpro.common.exception.UserNotFoundException;
import com.fintrackpro.expense.repository.ExpenseRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AnalyticsService {
	private final UserRepository userRepository;
	private final ExpenseRepository expenseRepository;

	// ✅ Get Logged-in User
	private User getLoggedInUser() {
		String email = SecurityContextHolder.getContext().getAuthentication().getName();

		return userRepository.findByEmail(email).orElseThrow(() -> new UserNotFoundException("User not found"));
	}

	// 📅 Start Date
	private LocalDate getStartDate(String month) {
		return LocalDate.parse(month + "-01");
	}

	// 📅 End Date
	private LocalDate getEndDate(LocalDate startDate) {
		return startDate.withDayOfMonth(startDate.lengthOfMonth());
	}

	// 🔄 Safe conversion (important for DB differences)
	private Double convertToDouble(Object value) {
		if (value instanceof Double)
			return (Double) value;
		if (value instanceof BigDecimal)
			return ((BigDecimal) value).doubleValue();
		return 0.0;
	}

	public SummaryResponse getSummary(String month) {
		User user = getLoggedInUser();

		LocalDate startDate = getStartDate(month);
		LocalDate endDate = getEndDate(startDate);
		Double total = expenseRepository.getTotalExpense(user, startDate, endDate);

		return new SummaryResponse(total != null ? total : 0.0);
	}

	public List<CategoryAnalyticsResponse> getCategoryBreakdown(String month) {

		User user = getLoggedInUser();
		LocalDate startDate = getStartDate(month);
		LocalDate endDate = getEndDate(startDate);

		List<Object[]> result = expenseRepository.getCategoryWiseExpense(user, startDate, endDate);

		return result.stream().map(obj -> new CategoryAnalyticsResponse((String) obj[0], convertToDouble(obj[1])))
				.toList();

	}

}
