package com.fintrackpro.budget.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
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
public class BudgetRequestDto {
	@NotBlank(message = "Category is required")
	private String category;

	@NotNull(message = "Amount is required")
	private Double amount;

	@NotBlank(message = "Month is required")
	private String month;
}
