package com.tripnest.backend.dto;
import jakarta.validation.constraints.*;
public record RegistrationRequest(@NotBlank String name,@NotBlank @Email String email,@NotBlank @Size(min=8) String password) {}
