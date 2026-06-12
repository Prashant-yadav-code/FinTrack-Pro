package com.fintrackpro.auth.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.fintrackpro.auth.dto.AdminResponseDto;
import com.fintrackpro.auth.service.UserService;

import jakarta.validation.constraints.Size;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

	private final UserService userService;

	public AdminController(UserService userService) {
		this.userService = userService;
	}

	@PreAuthorize("hasRole('ADMIN')")
	@GetMapping("/{id}")
	public ResponseEntity<AdminResponseDto> getByUserId(@PathVariable long id) {
		return ResponseEntity.ok(userService.getById(id));
	}

	@PreAuthorize("hasRole('ADMIN')")
	@GetMapping
	public ResponseEntity<List<AdminResponseDto>> getAll() {
		return ResponseEntity.ok(userService.getAllUsers());
	}

	@PreAuthorize("hasRole('ADMIN')")
	@DeleteMapping("/{id}")
	public ResponseEntity<String> deleteUser(@PathVariable long id) {
		userService.deleteUser(id);
		return ResponseEntity.ok("User deleted successfully");
	}

	@PreAuthorize("hasRole('ADMIN')")
	@PutMapping("/{id}/reset-password")
	public ResponseEntity<String> resetPassword(@PathVariable long id,
			@RequestParam @Size(min = 6) String newPassword) {

		userService.resetPassword(id, newPassword);
		return ResponseEntity.ok("Password reset successfully");
	}

	@PreAuthorize("hasRole('ADMIN')")
	@PutMapping("/{id}/make-admin")
	public ResponseEntity<String> makeAdmin(@PathVariable long id) {
		userService.makeAdmin(id);
		return ResponseEntity.ok("User promoted to ADMIN");
	}
}