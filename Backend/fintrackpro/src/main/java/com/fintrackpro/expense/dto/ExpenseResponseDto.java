package com.fintrackpro.expense.dto;

import java.time.LocalDate;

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
public class ExpenseResponseDto {
	private Long id;
	private String category;
	private Double amount;
	private String description;
	private LocalDate date;
}
