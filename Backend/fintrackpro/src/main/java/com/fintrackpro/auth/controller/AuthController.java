package com.fintrackpro.auth.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.fintrackpro.auth.dto.AuthResponseDto;
import com.fintrackpro.auth.dto.LoginRequestDto;
import com.fintrackpro.auth.dto.RegisterRequestDto;
import com.fintrackpro.auth.service.AuthService;
import com.fintrackpro.auth.service.UserService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

	@Autowired
	private UserService userService;

	@Autowired
	private AuthService authService;

	@PostMapping("/register")
	public ResponseEntity<String> saveUser(@Valid @RequestBody RegisterRequestDto dto) {
		userService.saveUser(dto);
		return ResponseEntity.status(HttpStatus.CREATED)
				.body("User registered successfully with email: " + dto.getEmail());
	}

	@PostMapping("/login")
	public ResponseEntity<AuthResponseDto> token(@Valid @RequestBody LoginRequestDto dto) {
		return ResponseEntity.ok(authService.generateToken(dto));
	}
}