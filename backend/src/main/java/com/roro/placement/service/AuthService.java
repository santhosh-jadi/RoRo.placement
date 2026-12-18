package com.roro.placement.service;

import com.roro.placement.config.RedisCacheService;
import com.roro.placement.dto.AuthDtos.*;
import com.roro.placement.exception.ApiException;
import com.roro.placement.model.*;
import com.roro.placement.repository.RefreshTokenRepository;
import com.roro.placement.repository.UserRepository;
import com.roro.placement.repository.VerificationTokenRepository;
import com.roro.placement.security.JwtService;
import io.jsonwebtoken.Claims;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.Duration;
import java.time.Instant;
import java.util.Date;
import java.util.HexFormat;
import java.util.UUID;

@Service
public class AuthService {

    private static final SecureRandom SECURE_RANDOM = new SecureRandom();

    private final UserRepository userRepository;
    private final VerificationTokenRepository verificationTokenRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtService jwtService;
    private final RedisCacheService cacheService;
    private final EmailService emailService;

    @Value("${app.mail.expose-dev-tokens:true}")
    private boolean exposeDevTokens;

    public AuthService(
            UserRepository userRepository,
            VerificationTokenRepository verificationTokenRepository,
            RefreshTokenRepository refreshTokenRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtService jwtService,
            RedisCacheService cacheService,
            EmailService emailService) {
        this.userRepository = userRepository;
        this.verificationTokenRepository = verificationTokenRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtService = jwtService;
        this.cacheService = cacheService;
        this.emailService = emailService;
    }

    @Transactional
    public AuthResponse register(RegisterRequest req, String clientIp) {
        String rateKey = "rate:register:" + (clientIp != null ? clientIp : "unknown");
        if (cacheService.isRateLimited(rateKey, 15, Duration.ofMinutes(1))) {
            throw new ApiException(HttpStatus.TOO_MANY_REQUESTS, "Too many registration attempts. Please wait a minute.");
        }

        String email = req.email().trim().toLowerCase();
        if (userRepository.existsByEmailIgnoreCase(email)) {
            throw new ApiException(HttpStatus.CONFLICT, "An account with this email already exists");
        }

        validatePasswordStrength(req.password());

        String username = (req.username() != null && !req.username().isBlank())
                ? req.username().trim()
                : generateUniqueUsername(email);
        if (userRepository.existsByUsernameIgnoreCase(username)) {
            throw new ApiException(HttpStatus.CONFLICT, "Username is already taken");
        }

        User user = new User();
        user.setEmail(email);
        user.setUsername(username);
        user.setFullName(req.fullName().trim());
        user.setPasswordHash(passwordEncoder.encode(req.password()));
        user.setRole(Role.STUDENT);
        user.setAuthProvider(AuthProvider.LOCAL);
        user.setEmailVerified(false);
        user.setLastLogin(Instant.now());
        user = userRepository.save(user);

        String rawVerifyToken = createVerificationToken(user, TokenType.EMAIL_VERIFY, Duration.ofHours(24));
        emailService.sendVerificationEmail(user.getEmail(), user.getFullName(), rawVerifyToken);

        return issueTokens(user, exposeDevTokens ? "verifyToken=" + rawVerifyToken : null);
    }

    @Transactional
    public AuthResponse login(LoginRequest req, String clientIp) {
        String bucket = "rate:login:" + (clientIp != null ? clientIp : "unknown");
        if (cacheService.isRateLimited(bucket, 20, Duration.ofMinutes(1))) {
            throw new ApiException(HttpStatus.TOO_MANY_REQUESTS, "Too many login attempts. Please wait a minute.");
        }

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(req.identifier().trim(), req.password()));

        User user = userRepository.findByEmailIgnoreCase(req.identifier().trim())
                .or(() -> userRepository.findByUsernameIgnoreCase(req.identifier().trim()))
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "User not found"));

        if (!user.isEnabled()) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Account is disabled. Contact support.");
        }

        user.setLastLogin(Instant.now());
        userRepository.save(user);

        return issueTokens(user, null);
    }

    @Transactional
    public AuthResponse refresh(String rawRefreshToken) {
        if (rawRefreshToken == null || rawRefreshToken.isBlank()) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Refresh token is required");
        }
        Claims claims;
        try {
            claims = jwtService.parseClaims(rawRefreshToken);
        } catch (Exception ex) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Invalid or expired refresh token");
        }

        if (!"refresh".equals(claims.get("type", String.class))) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Token is not a refresh token");
        }

        String hash = sha256(rawRefreshToken);
        RefreshToken stored = refreshTokenRepository.findByTokenHash(hash)
                .orElseThrow(() -> new ApiException(HttpStatus.UNAUTHORIZED, "Refresh token not recognized"));

        if (stored.isRevoked() || stored.getExpiresAt().isBefore(Instant.now())) {
            throw new ApiException(HttpStatus.UNAUTHORIZED, "Refresh token revoked or expired");
        }

        stored.setRevoked(true);
        refreshTokenRepository.save(stored);

        User user = stored.getUser();
        if (!user.isEnabled()) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Account is disabled");
        }
        return issueTokens(user, null);
    }

    @Transactional
    public void logout(String accessToken, String refreshToken) {
        if (accessToken != null && !accessToken.isBlank()) {
            try {
                Claims claims = jwtService.parseClaims(accessToken);
                String jti = claims.getId();
                Date exp = claims.getExpiration();
                if (jti != null && exp != null) {
                    long ttlMs = Math.max(1000L, exp.getTime() - System.currentTimeMillis());
                    cacheService.set("jwt:blacklist:" + jti, "revoked", Duration.ofMillis(ttlMs));
                }
            } catch (Exception ignored) {
                // Already invalid/expired
            }
        }
        if (refreshToken != null && !refreshToken.isBlank()) {
            refreshTokenRepository.findByTokenHash(sha256(refreshToken)).ifPresent(rt -> {
                rt.setRevoked(true);
                refreshTokenRepository.save(rt);
            });
        }
    }

    @Transactional
    public MessageResponse verifyEmail(String rawToken) {
        VerificationToken vt = verificationTokenRepository
                .findByTokenAndTokenType(sha256(rawToken.trim()), TokenType.EMAIL_VERIFY)
                .orElseThrow(() -> new ApiException(HttpStatus.BAD_REQUEST, "Invalid verification token"));

        if (vt.getUsedAt() != null) {
            return new MessageResponse("Email is already verified");
        }
        if (vt.getExpiresAt().isBefore(Instant.now())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Verification token has expired");
        }

        User user = vt.getUser();
        user.setEmailVerified(true);
        userRepository.save(user);

        vt.setUsedAt(Instant.now());
        verificationTokenRepository.save(vt);

        return new MessageResponse("Email verified successfully!");
    }

    @Transactional
    public MessageResponse resendVerification(String email) {
        User user = userRepository.findByEmailIgnoreCase(email.trim())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "No account found with that email"));

        if (user.isEmailVerified()) {
            return new MessageResponse("Email is already verified");
        }

        String rawToken = createVerificationToken(user, TokenType.EMAIL_VERIFY, Duration.ofHours(24));
        emailService.sendVerificationEmail(user.getEmail(), user.getFullName(), rawToken);
        return new MessageResponse("Verification email sent", exposeDevTokens ? rawToken : null);
    }

    @Transactional
    public MessageResponse forgotPassword(String email, String clientIp) {
        String rateKey = "rate:forgot:" + (clientIp != null ? clientIp : "unknown");
        if (cacheService.isRateLimited(rateKey, 10, Duration.ofMinutes(1))) {
            throw new ApiException(HttpStatus.TOO_MANY_REQUESTS, "Too many reset requests. Please try again shortly.");
        }

        // Never reveal whether an email address is registered
        String genericMsg = "If an account with that email is registered, a password reset link has been sent.";
        return userRepository.findByEmailIgnoreCase(email.trim())
                .map(user -> {
                    String rawToken = createVerificationToken(user, TokenType.PASSWORD_RESET, Duration.ofMinutes(30));
                    emailService.sendPasswordResetEmail(user.getEmail(), user.getFullName(), rawToken);
                    return new MessageResponse(genericMsg, exposeDevTokens ? rawToken : null);
                })
                .orElseGet(() -> new MessageResponse(genericMsg, null));
    }

    @Transactional
    public MessageResponse resetPassword(ResetPasswordRequest req) {
        validatePasswordStrength(req.newPassword());

        VerificationToken vt = verificationTokenRepository
                .findByTokenAndTokenType(sha256(req.token().trim()), TokenType.PASSWORD_RESET)
                .orElseThrow(() -> new ApiException(HttpStatus.BAD_REQUEST, "Invalid or expired password reset token"));

        if (vt.getUsedAt() != null || vt.getExpiresAt().isBefore(Instant.now())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Password reset token has expired or already been used");
        }

        User user = vt.getUser();
        user.setPasswordHash(passwordEncoder.encode(req.newPassword()));
        userRepository.save(user);

        vt.setUsedAt(Instant.now());
        verificationTokenRepository.save(vt);

        refreshTokenRepository.deleteByUser(user);
        return new MessageResponse("Password reset successfully. Please sign in with your new password.");
    }

    public static void validatePasswordStrength(String password) {
        if (password == null || password.length() < 8) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Password must be at least 8 characters long.");
        }
        boolean hasUpper = password.chars().anyMatch(Character::isUpperCase);
        boolean hasLower = password.chars().anyMatch(Character::isLowerCase);
        boolean hasDigit = password.chars().anyMatch(Character::isDigit);
        boolean hasSpecial = password.chars().anyMatch(c -> !Character.isLetterOrDigit(c));
        if (!hasUpper || !hasLower || !hasDigit || !hasSpecial) {
            throw new ApiException(HttpStatus.BAD_REQUEST,
                    "Password must include uppercase, lowercase, a number, and a special character.");
        }
    }

    private String generateUniqueUsername(String email) {
        String base = email.split("@")[0].replaceAll("[^a-zA-Z0-9_]", "");
        if (base.length() < 3) base = "learner";
        if (base.length() > 30) base = base.substring(0, 30);
        String candidate = base;
        int suffix = 1;
        while (userRepository.existsByUsernameIgnoreCase(candidate)) {
            candidate = base + suffix++;
        }
        return candidate;
    }

    private String createVerificationToken(User user, TokenType type, Duration ttl) {
        verificationTokenRepository.deleteByUserAndTokenType(user, type);
        byte[] bytes = new byte[32];
        SECURE_RANDOM.nextBytes(bytes);
        String rawToken = HexFormat.of().formatHex(bytes);

        VerificationToken vt = new VerificationToken();
        vt.setUser(user);
        vt.setToken(sha256(rawToken)); // Store only SHA-256 hash in DB
        vt.setTokenType(type);
        vt.setExpiresAt(Instant.now().plus(ttl));
        verificationTokenRepository.save(vt);
        return rawToken;
    }

    private AuthResponse issueTokens(User user, String devHint) {
        String accessToken = jwtService.generateAccessToken(user);
        String refreshToken = jwtService.generateRefreshToken(user);

        RefreshToken rt = new RefreshToken();
        rt.setUser(user);
        rt.setTokenHash(sha256(refreshToken));
        rt.setExpiresAt(Instant.now().plusMillis(jwtService.getRefreshExpirationMs()));
        refreshTokenRepository.save(rt);

        return new AuthResponse(
                accessToken,
                refreshToken,
                jwtService.getAccessExpirationMs(),
                UserSummary.from(user),
                devHint
        );
    }

    private String sha256(String raw) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            return HexFormat.of().formatHex(md.digest(raw.getBytes(StandardCharsets.UTF_8)));
        } catch (Exception e) {
            throw new IllegalStateException(e);
        }
    }
}
