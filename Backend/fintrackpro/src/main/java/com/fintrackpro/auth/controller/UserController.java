package com.fintrackpro.auth.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fintrackpro.auth.dto.UpdateProfileRequest;
import com.fintrackpro.auth.dto.UserResponseDto;
import com.fintrackpro.auth.service.UserService;

@RestController
@RequestMapping("/api/users")
public class UserController {

	private final UserService userService;

	public UserController(UserService userService) {
		this.userService = userService;
	}

	// GET CURRENT USER
	@GetMapping("/me")
	public ResponseEntity<UserResponseDto> getCurrentUser(Authentication authentication) {

		String email = authentication.getName();

		return ResponseEntity.ok(userService.getCurrentUser(email));
	}

	// UPDATE PROFILE
	@PutMapping("/update")
	public ResponseEntity<UserResponseDto> updateProfile(Authentication authentication,
			@RequestBody UpdateProfileRequest request) {

		String email = authentication.getName();

		return ResponseEntity.ok(userService.updateProfile(email, request));
	}
}