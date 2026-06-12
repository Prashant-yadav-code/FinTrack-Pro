package com.fintrackpro.analytics.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.fintrackpro.analytics.dto.CategoryAnalyticsResponse;
import com.fintrackpro.analytics.dto.SummaryResponse;
import com.fintrackpro.analytics.service.AnalyticsService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/analytics")
@RequiredArgsConstructor
public class AnalyticsController {

	private final AnalyticsService analyticsService;

	@PreAuthorize("hasRole('CUSTOMER')")
	@GetMapping("/summary")
	public ResponseEntity<SummaryResponse> getSummary(@RequestParam String month) {

		SummaryResponse response = analyticsService.getSummary(month);

		return ResponseEntity.status(HttpStatus.OK).body(response);
	}

	@PreAuthorize("hasRole('CUSTOMER')")
	@GetMapping("/category-breakdown")
	public ResponseEntity<List<CategoryAnalyticsResponse>> getCategoryBreakdown(@RequestParam String month) {

		List<CategoryAnalyticsResponse> response = analyticsService.getCategoryBreakdown(month);

		return ResponseEntity.ok(response);
	}
}