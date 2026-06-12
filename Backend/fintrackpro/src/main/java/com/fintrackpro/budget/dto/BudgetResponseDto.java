package com.fintrackpro.budget.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class BudgetResponseDto {
	private Long id;
	private String category;
	private Double amount;
	private String month;
	private Double spent;
	private Double remaining;
	private Double percentage;
}
