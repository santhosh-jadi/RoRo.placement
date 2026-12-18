package com.roro.placement.controller;

import com.roro.placement.dto.AuthDtos.*;
import com.roro.placement.security.CookieUtil;
import com.roro.placement.security.JwtService;
import com.roro.placement.service.AuthService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.web.csrf.CsrfToken;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;
    private final CookieUtil cookieUtil;
    private final JwtService jwtService;

    @Value("${app.oauth.google-enabled:false}")
    private boolean googleOAuthEnabled;

    public AuthController(AuthService authService, CookieUtil cookieUtil, JwtService jwtService) {
        this.authService = authService;
        this.cookieUtil = cookieUtil;
        this.jwtService = jwtService;
    }

    @GetMapping("/csrf")
    public ResponseEntity<Map<String, String>> csrf(CsrfToken token) {
        return ResponseEntity.ok(Map.of(
                "headerName", token.getHeaderName(),
                "parameterName", token.getParameterName(),
                "token", token.getToken()
        ));
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(
            @Valid @RequestBody RegisterRequest req,
            HttpServletRequest httpReq,
            HttpServletResponse httpRes) {
        AuthResponse res = authService.register(req, httpReq.getRemoteAddr());
        cookieUtil.addAuthCookies(httpRes, res.accessToken(), res.refreshToken(),
                jwtService.getAccessExpirationMs(), jwtService.getRefreshExpirationMs(), true);
        return ResponseEntity.status(HttpStatus.CREATED).body(res);
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(
            @Valid @RequestBody LoginRequest req,
            HttpServletRequest httpReq,
            HttpServletResponse httpRes) {
        AuthResponse res = authService.login(req, httpReq.getRemoteAddr());
        boolean remember = req.rememberMe() == null || req.rememberMe();
        cookieUtil.addAuthCookies(httpRes, res.accessToken(), res.refreshToken(),
                jwtService.getAccessExpirationMs(), jwtService.getRefreshExpirationMs(), remember);
        return ResponseEntity.ok(res);
    }

    @PostMapping("/refresh")
    public ResponseEntity<AuthResponse> refresh(
            @RequestBody(required = false) RefreshRequest req,
            HttpServletRequest httpReq,
            HttpServletResponse httpRes) {
        String rawRefresh = (req != null && req.refreshToken() != null && !req.refreshToken().isBlank())
                ? req.refreshToken()
                : cookieUtil.extractCookie(httpReq, CookieUtil.REFRESH_COOKIE);
        AuthResponse res = authService.refresh(rawRefresh);
        cookieUtil.addAuthCookies(httpRes, res.accessToken(), res.refreshToken(),
                jwtService.getAccessExpirationMs(), jwtService.getRefreshExpirationMs(), true);
        return ResponseEntity.ok(res);
    }

    @PostMapping("/logout")
    public ResponseEntity<MessageResponse> logout(
            @RequestHeader(value = HttpHeaders.AUTHORIZATION, required = false) String authHeader,
            @RequestBody(required = false) LogoutRequest req,
            HttpServletRequest httpReq,
            HttpServletResponse httpRes) {
        String accessToken = (authHeader != null && authHeader.startsWith("Bearer "))
                ? authHeader.substring(7).trim()
                : cookieUtil.extractCookie(httpReq, CookieUtil.ACCESS_COOKIE);
        String refreshToken = (req != null && req.refreshToken() != null)
                ? req.refreshToken()
                : cookieUtil.extractCookie(httpReq, CookieUtil.REFRESH_COOKIE);

        authService.logout(accessToken, refreshToken);
        cookieUtil.clearAuthCookies(httpRes);
        return ResponseEntity.ok(new MessageResponse("Logged out securely"));
    }

    @GetMapping("/verify-email")
    public ResponseEntity<MessageResponse> verifyEmail(@RequestParam String token) {
        return ResponseEntity.ok(authService.verifyEmail(token));
    }

    @PostMapping("/resend-verification")
    public ResponseEntity<MessageResponse> resendVerification(@Valid @RequestBody ResendVerificationRequest req) {
        return ResponseEntity.ok(authService.resendVerification(req.email()));
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<MessageResponse> forgotPassword(
            @Valid @RequestBody ForgotPasswordRequest req,
            HttpServletRequest httpReq) {
        return ResponseEntity.ok(authService.forgotPassword(req.email(), httpReq.getRemoteAddr()));
    }

    @PostMapping("/reset-password")
    public ResponseEntity<MessageResponse> resetPassword(@Valid @RequestBody ResetPasswordRequest req) {
        return ResponseEntity.ok(authService.resetPassword(req));
    }

    @GetMapping("/oauth/providers")
    public ResponseEntity<Map<String, Object>> oauthProviders() {
        return ResponseEntity.ok(Map.of(
                "googleEnabled", googleOAuthEnabled,
                "googleAuthUrl", googleOAuthEnabled ? "/oauth2/authorization/google" : ""
        ));
    }
}
