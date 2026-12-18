package com.roro.placement.dto;

import com.roro.placement.model.Role;
import com.roro.placement.model.User;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

public class AuthDtos {

    public record RegisterRequest(
            @NotBlank @Email String email,
            @Size(min = 3, max = 40) String username,
            @NotBlank @Size(min = 2, max = 100) String fullName,
            @NotBlank @Size(min = 8, max = 100) String password
    ) {}

    public record LoginRequest(
            @NotBlank String identifier,
            @NotBlank String password,
            Boolean rememberMe
    ) {}

    public record RefreshRequest(
            String refreshToken
    ) {}

    public record LogoutRequest(
            String refreshToken
    ) {}

    public record ForgotPasswordRequest(
            @NotBlank @Email String email
    ) {}

    public record ResetPasswordRequest(
            @NotBlank String token,
            @NotBlank @Size(min = 8, max = 100) String newPassword
    ) {}

    public record ResendVerificationRequest(
            @NotBlank @Email String email
    ) {}

    public record ChangePasswordRequest(
            @NotBlank String currentPassword,
            @NotBlank @Size(min = 8, max = 100) String newPassword
    ) {}

    public record DeleteAccountRequest(
            String password
    ) {}

    public record UpdateProfileRequest(
            @Size(min = 2, max = 100) String fullName,
            String bio,
            String targetCompanies,
            String avatarUrl,
            String preferredLanguage,
            String theme,
            Integer dailyGoal,
            Boolean emailNotifications
    ) {}

    public record UserSummary(
            UUID id,
            String email,
            String username,
            String fullName,
            Role role,
            boolean emailVerified,
            String avatarUrl,
            String bio,
            String targetCompanies,
            String preferredLanguage,
            String theme,
            int dailyGoal,
            boolean emailNotifications,
            int currentStreak,
            int longestStreak,
            LocalDate lastActiveDate,
            Instant lastLogin
    ) {
        public static UserSummary from(User u) {
            return new UserSummary(
                    u.getId(),
                    u.getEmail(),
                    u.getUsername(),
                    u.getFullName(),
                    u.getRole(),
                    u.isEmailVerified(),
                    u.getAvatarUrl(),
                    u.getBio(),
                    u.getTargetCompanies(),
                    u.getPreferredLanguage(),
                    u.getTheme(),
                    u.getDailyGoal(),
                    u.isEmailNotifications(),
                    u.getCurrentStreak(),
                    u.getLongestStreak(),
                    u.getLastActiveDate(),
                    u.getLastLogin()
            );
        }
    }

    public record AuthResponse(
            String accessToken,
            String refreshToken,
            long expiresInMs,
            UserSummary user,
            String devActionHint
    ) {}

    public record MessageResponse(
            String message,
            String devToken
    ) {
        public MessageResponse(String message) {
            this(message, null);
        }
    }
}
