package com.fintrackpro.expense.dto;

import java.time.LocalDate;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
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
public class ExpenseRequestDto {

	@NotBlank(message = "Category is required")
	private String category;

	@NotNull(message = "Amount is required")
	@Positive(message = "Amount must be greater than 0")
	private Double amount;

	@NotBlank(message = "Description is required")
	@Size(max = 255, message = "Description too long")
	private String description;

	@NotNull(message = "Date is required")
	@PastOrPresent(message = "Date cannot be in future")
	private LocalDate date;
}