package com.fintrackpro.auth.service;

import java.time.LocalDate;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.fintrackpro.auth.dto.AdminResponseDto;
import com.fintrackpro.auth.dto.RegisterRequestDto;
import com.fintrackpro.auth.dto.UpdateProfileRequest;
import com.fintrackpro.auth.dto.UserResponseDto;
import com.fintrackpro.auth.entity.Role;
import com.fintrackpro.auth.entity.User;
import com.fintrackpro.auth.repository.RoleRepository;
import com.fintrackpro.auth.repository.UserRepository;
import com.fintrackpro.common.exception.AlreadyExistsException;
import com.fintrackpro.common.exception.ResourceNotFoundException;
import com.fintrackpro.common.exception.UnauthorizedException;
import com.fintrackpro.common.exception.UserNotFoundException;

@Service
public class UserService {

	private final UserRepository userRepository;
	private final RoleRepository roleRepository;
	private final PasswordEncoder passwordEncoder;

	public UserService(UserRepository userRepository, RoleRepository roleRepository, PasswordEncoder passwordEncoder) {
		this.userRepository = userRepository;
		this.roleRepository = roleRepository;
		this.passwordEncoder = passwordEncoder;
	}

	private AdminResponseDto mapToDto(User user) {

		List<String> roles = user.getRoles().stream().map(role -> role.getRoleName()).toList();

		return AdminResponseDto.builder().id(user.getId()).name(user.getUserNameField()).email(user.getEmail())
				.roles(roles).build();
	}

	public AdminResponseDto getById(long id) {

		User user = userRepository.findById(id)
				.orElseThrow(() -> new UserNotFoundException("User not found with id: " + id));
		return mapToDto(user);
	}

	public List<AdminResponseDto> getAllUsers() {
		return userRepository.findAll().stream().map(this::mapToDto).toList();
	}

	public void deleteUser(long id) {
		User user = userRepository.findById(id).orElseThrow(() -> new UserNotFoundException("User not found"));

		if (user.getRoles().stream().anyMatch(r -> r.getRoleName().equals("ADMIN"))) {
			throw new UnauthorizedException("Admin cannot be deleted");
		}

		userRepository.delete(user);
	}

	public void resetPassword(long id, String newPassword) {
		if (newPassword == null || newPassword.length() < 6) {
			throw new RuntimeException("Password must be at least 6 characters");
		}

		User user = userRepository.findById(id).orElseThrow(() -> new UserNotFoundException("User not found"));

		user.setPassword(passwordEncoder.encode(newPassword));
		userRepository.save(user);
	}

	public void makeAdmin(long id) {
		User user = userRepository.findById(id).orElseThrow(() -> new UserNotFoundException("User not found"));

		Role adminRole = roleRepository.findByRoleName("ADMIN")
				.orElseThrow(() -> new ResourceNotFoundException("ADMIN role not found"));

		if (user.getRoles().contains(adminRole)) {
			throw new AlreadyExistsException("User is already an ADMIN");
		}

		user.getRoles().add(adminRole);
		userRepository.save(user);
	}

	public User saveUser(RegisterRequestDto dto) {
		if (userRepository.existsByEmail(dto.getEmail())) {
			throw new AlreadyExistsException("Email already in use");
		}

		if (userRepository.existsByName(dto.getName())) {
			throw new AlreadyExistsException("Username already taken");
		}

		Role role = roleRepository.findByRoleName("CUSTOMER")
				.orElseThrow(() -> new ResourceNotFoundException("Role not found"));

		Set<Role> roles = new HashSet<>();
		roles.add(role);

		User user = User.builder().name(dto.getName()).email(dto.getEmail())
				.password(passwordEncoder.encode(dto.getPassword())).createDate(LocalDate.now()).roles(roles).build();

		return userRepository.save(user);
	}

	/// for the profile page in the frontend

	public UserResponseDto getCurrentUser(String email) {

		User user = userRepository.findByEmail(email).orElseThrow(() -> new UserNotFoundException("User not found"));

		return UserResponseDto.builder().id(user.getId()).fullName(user.getName()).email(user.getEmail()).build();
	}

	public UserResponseDto updateProfile(String currentEmail, UpdateProfileRequest request) {

		User user = userRepository.findByEmail(currentEmail)
				.orElseThrow(() -> new UserNotFoundException("User not found"));

		// CHECK EMAIL ALREADY EXISTS
		if (!user.getEmail().equals(request.getEmail()) && userRepository.existsByEmail(request.getEmail())) {

			throw new AlreadyExistsException("Email already in use");
		}

		// UPDATE NAME
		user.setName(request.getFullName());

		// UPDATE EMAIL
		user.setEmail(request.getEmail());

		// UPDATE PASSWORD ONLY IF PROVIDED
		if (request.getPassword() != null && !request.getPassword().isBlank()) {

			user.setPassword(passwordEncoder.encode(request.getPassword()));
		}

		User updatedUser = userRepository.save(user);

		return UserResponseDto.builder().id(updatedUser.getId()).fullName(updatedUser.getName())
				.email(updatedUser.getEmail()).build();
	}
}