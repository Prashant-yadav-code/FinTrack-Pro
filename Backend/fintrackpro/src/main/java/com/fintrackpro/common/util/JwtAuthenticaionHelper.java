package com.fintrackpro.common.util;

import java.util.Date;
import java.util.HashMap;
import java.util.Map;
import java.util.stream.Collectors;

import javax.crypto.spec.SecretKeySpec;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import com.fintrackpro.auth.entity.User;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;

@Component
public class JwtAuthenticaionHelper {

	@Value("${jwt.secret}")
	private String secretKey;

	private static final long VALIDITY = 60 * 60 * 1000;

	public Claims getClaimsFromToken(String token) {
		Claims claims = Jwts.parserBuilder().setSigningKey(secretKey.getBytes()).build().parseClaimsJws(token)
				.getBody();
		return claims;
	}

	public String getUserNameFromToken(String token) {

		Claims claims = getClaimsFromToken(token);
		return claims.getSubject();

	}

	public boolean isTokenExpired(String token) {
		Claims claims = getClaimsFromToken(token);

		Date expDate = claims.getExpiration();

		return expDate.before(new Date());
	}

	public String generateToken(UserDetails userDetails) {

		User user = (User) userDetails;

		Map<String, Object> claims = new HashMap<>();

		// ✅ ADD IMPORTANT CLAIMS
		claims.put("userId", user.getId());

		claims.put("roles",
				user.getAuthorities().stream().map(auth -> auth.getAuthority()).collect(Collectors.toList()));

		return Jwts.builder().setClaims(claims).setSubject(user.getUsername()) // email
				.setIssuedAt(new Date()).setExpiration(new Date(System.currentTimeMillis() + VALIDITY))
				.signWith(new SecretKeySpec(secretKey.getBytes(), SignatureAlgorithm.HS512.getJcaName()),
						SignatureAlgorithm.HS512)
				.compact();
	}
}
