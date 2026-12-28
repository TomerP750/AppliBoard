package com.backend.appliboard.features.authentication.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;

import java.util.Locale;

public record LoginRequestDto(
        @NotBlank(message = "Email is required") @Email(message = "Email must be valid") String email,
        @NotBlank(message = "Password is required") String password
) {
    /** Emails are stored lowercase; PostgreSQL compares them case-sensitively. */
    public LoginRequestDto {
        email = email == null ? null : email.trim().toLowerCase(Locale.ROOT);
    }
}
