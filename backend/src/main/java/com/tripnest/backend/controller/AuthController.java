package com.tripnest.backend.controller;
import com.tripnest.backend.dto.*; import com.tripnest.backend.service.AuthService; import jakarta.validation.Valid; import org.springframework.http.ResponseEntity; import org.springframework.web.bind.annotation.*;
@RestController @RequestMapping("/api/auth") public class AuthController {
 private final AuthService auth; public AuthController(AuthService auth){this.auth=auth;}
 @PostMapping("/register") public ResponseEntity<AuthResponse> register(@Valid @RequestBody RegistrationRequest r){return ResponseEntity.ok(auth.register(r));}
 @PostMapping("/login") public ResponseEntity<AuthResponse> login(@Valid @RequestBody LoginRequest r){return ResponseEntity.ok(auth.login(r));}
}
