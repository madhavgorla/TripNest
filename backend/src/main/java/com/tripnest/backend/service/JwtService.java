package com.tripnest.backend.service;

import com.tripnest.backend.entity.User;
import com.tripnest.backend.repository.UserRoleRepository;

import java.time.Instant;

import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.stereotype.Service;

@Service
public class JwtService {

    private final JwtEncoder encoder;
    private final UserRoleRepository userRoles;

    public JwtService(
            JwtEncoder encoder,
            UserRoleRepository userRoles
    ) {
        this.encoder = encoder;
        this.userRoles = userRoles;
    }

    public String generateToken(User user) {

        Instant now = Instant.now();

        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer("tripnest")
                .subject(user.getEmail())
                .issuedAt(now)
                .expiresAt(now.plusSeconds(3600))
                .claim("name", user.getName())
                .claim(
                        "roles",
                        userRoles.findByUserId(user.getId())
                                .stream()
                                .map(userRole -> userRole.getRole().getName())
                                .toList()
                )
                .build();

        return encoder.encode(
                JwtEncoderParameters.from(
                        JwsHeader.with(MacAlgorithm.HS256).build(),
                        claims
                )
        ).getTokenValue();
    }
}