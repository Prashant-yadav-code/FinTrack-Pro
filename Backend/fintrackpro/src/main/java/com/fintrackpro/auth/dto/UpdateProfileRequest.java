package com.fintrackpro.auth.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class UpdateProfileRequest {

	private String fullName;

	private String email;

	private String password;
}