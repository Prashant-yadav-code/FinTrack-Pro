package com.fintrackpro.auth.dto;

import java.util.List;

import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
public class AdminResponseDto {

	private long id;

	private String name;

	private String email;

	private List<String> roles;
}