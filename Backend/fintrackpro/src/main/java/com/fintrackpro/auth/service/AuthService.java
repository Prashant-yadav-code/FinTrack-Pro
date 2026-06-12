package com.fintrackpro.auth.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.stereotype.Service;

import com.fintrackpro.auth.dto.AuthResponseDto;
import com.fintrackpro.auth.dto.LoginRequestDto;
import com.fintrackpro.auth.entity.User;
import com.fintrackpro.auth.repository.UserRepository;
import com.fintrackpro.common.exception.UnauthorizedException;
import com.fintrackpro.common.util.JwtAuthenticaionHelper;

@Service
public class AuthService {

	@Autowired
	private AuthenticationManager authenticationManager;

	@Autowired
	private JwtAuthenticaionHelper helper;

	@Autowired
	private UserDetailsService userDetailsService;

	@Autowired
	private UserRepository userRepository;

	public AuthResponseDto generateToken(LoginRequestDto dto) {

		authenticate(dto.getEmail(), dto.getPassword());

		UserDetails userDetails = userDetailsService.loadUserByUsername(dto.getEmail());

		String token = helper.generateToken(userDetails);

		User user = userRepository.findByEmail(dto.getEmail())
				.orElseThrow(() -> new UnauthorizedException("User not found"));

		List<String> roles = user.getRoles().stream().map(role -> role.getRoleName()).toList();

		return AuthResponseDto.builder().jwtToken(token).roles(roles).build();
	}

	private void authenticate(String email, String password) {

		try {

			authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(email, password));

		} catch (Exception e) {

			throw new UnauthorizedException("Invalid email or password");
		}
	}
}