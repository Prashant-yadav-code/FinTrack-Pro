package com.fintrackpro.common.exception;

import java.time.LocalDateTime;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import jakarta.servlet.http.HttpServletRequest;

@RestControllerAdvice
public class GlobalExceptionHandler {

	// 🔹 Common builder method (DRY principle)
	private ResponseEntity<ErrorResponse> buildResponse(Exception ex, HttpStatus status, HttpServletRequest request) {

		ErrorResponse error = new ErrorResponse(LocalDateTime.now(), ex.getMessage(), status.value(),
				request.getRequestURI());

		return new ResponseEntity<>(error, status);
	}

	// 🔴 User Not Found
	@ExceptionHandler(UserNotFoundException.class)
	public ResponseEntity<ErrorResponse> handleUserNotFound(UserNotFoundException ex, HttpServletRequest request) {

		return buildResponse(ex, HttpStatus.NOT_FOUND, request);
	}

	// 🔴 Resource Not Found
	@ExceptionHandler(ResourceNotFoundException.class)
	public ResponseEntity<ErrorResponse> handleResourceNotFound(ResourceNotFoundException ex,
			HttpServletRequest request) {

		return buildResponse(ex, HttpStatus.NOT_FOUND, request);
	}

	// 🔴 Already Exists
	@ExceptionHandler(AlreadyExistsException.class)
	public ResponseEntity<ErrorResponse> handleAlreadyExists(AlreadyExistsException ex, HttpServletRequest request) {

		return buildResponse(ex, HttpStatus.BAD_REQUEST, request);
	}

	// 🔴 Unauthorized
	@ExceptionHandler(UnauthorizedException.class)
	public ResponseEntity<ErrorResponse> handleUnauthorized(UnauthorizedException ex, HttpServletRequest request) {

		return buildResponse(ex, HttpStatus.FORBIDDEN, request);
	}

	// 🔴 Fallback (VERY IMPORTANT)
	@ExceptionHandler(Exception.class)
	public ResponseEntity<ErrorResponse> handleGlobal(Exception ex, HttpServletRequest request) {

		return buildResponse(ex, HttpStatus.INTERNAL_SERVER_ERROR, request);
	}
}