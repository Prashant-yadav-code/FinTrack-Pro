package com.fintrackpro.analytics.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class CategoryAnalyticsResponse {
	private String category;
	private Double total;
}