package com.backend.appliboard.features.authentication.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.util.Locale;

public record SignupRequestDto(
        @NotNull(message = "First name is required")
        @Pattern(regexp = "^\\p{L}{2,10}$", message = "First name must be 2 to 10 letters")
        String firstName,

        @NotNull(message = "Last name is required")
        @Pattern(regexp = "^\\p{L}{2,10}$", message = "Last name must be 2 to 10 letters")
        String lastName,

        @NotBlank(message = "Email is required")
        @Email(message = "Email must be valid")
        String email,

        @NotBlank(message = "Password is required")
        @Size(min = 8, max = 255, message = "Password must be between 8 and 255 characters")
        String password,

        @NotBlank(message = "Confirm password is required")
        String confirmPassword
) {
    /** Emails are stored lowercase; PostgreSQL compares them case-sensitively. */
    public SignupRequestDto {
        firstName = firstName == null ? null : firstName.strip();
        lastName = lastName == null ? null : lastName.strip();
        email = email == null ? null : email.trim().toLowerCase(Locale.ROOT);
    }
}
