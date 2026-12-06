package com.backend.appliboard.features.authentication.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.util.Locale;

public record SignupRequestDto(
        @NotBlank
        @Size(min = 2, max = 50)
        String firstName,

        @NotBlank
        @Size(min = 2, max = 50)
        String lastName,

        @NotBlank
        @Email
        String email,

        @NotBlank
        @Size(min = 8, max = 255)
        String password,

        @NotBlank
        String confirmPassword
) {
    /** Emails are stored lowercase; PostgreSQL compares them case-sensitively. */
    public SignupRequestDto {
        email = email == null ? null : email.trim().toLowerCase(Locale.ROOT);
    }
}
