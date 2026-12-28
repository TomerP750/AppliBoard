package com.backend.appliboard.features.user.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

import java.util.Locale;

/** Empty fields are allowed and keep the user's current value. */
public record UpdateUserDto(

        @Pattern(regexp = "^$|^\\p{L}{2,10}$", message = "First name must be 2 to 10 letters")
        String firstName,

        @Pattern(regexp = "^$|^\\p{L}{2,10}$", message = "Last name must be 2 to 10 letters")
        String lastName,

        @Email(message = "Email must be valid")
        @Size(max = 255, message = "Email must not exceed 255 characters")
        String email,

        @Size(max = 2048, message = "Avatar URL must not exceed 2048 characters")
        String avatarUrl
) {
    /** Emails are stored lowercase; PostgreSQL compares them case-sensitively. */
    public UpdateUserDto {
        firstName = firstName == null ? null : firstName.strip();
        lastName = lastName == null ? null : lastName.strip();
        email =email == null ? null : email.trim().toLowerCase(Locale.ROOT);
    }
}
