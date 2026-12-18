package com.roro.placement.controller;

import com.roro.placement.dto.AuthDtos.*;
import com.roro.placement.dto.PlatformDtos.MentorFeedbackDto;
import com.roro.placement.security.CookieUtil;
import com.roro.placement.security.UserPrincipal;
import com.roro.placement.service.AuthService;
import com.roro.placement.service.MentorService;
import com.roro.placement.service.UserService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/users/me")
public class UserController {

    private final UserService userService;
    private final MentorService mentorService;
    private final AuthService authService;
    private final CookieUtil cookieUtil;

    public UserController(UserService userService, MentorService mentorService, AuthService authService, CookieUtil cookieUtil) {
        this.userService = userService;
        this.mentorService = mentorService;
        this.authService = authService;
        this.cookieUtil = cookieUtil;
    }

    @GetMapping
    public ResponseEntity<UserSummary> getMe(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(userService.getCurrentUser(principal.getId()));
    }

    @PutMapping
    public ResponseEntity<UserSummary> updateMe(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody UpdateProfileRequest req) {
        return ResponseEntity.ok(userService.updateProfile(principal.getId(), req));
    }

    @PostMapping("/password")
    public ResponseEntity<MessageResponse> changePassword(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody ChangePasswordRequest req) {
        return ResponseEntity.ok(userService.changePassword(principal.getId(), req));
    }

    @PostMapping("/avatar")
    public ResponseEntity<UserSummary> uploadAvatar(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestParam("file") MultipartFile file) {
        return ResponseEntity.ok(userService.uploadAvatar(principal.getId(), file));
    }

    @GetMapping("/feedback")
    public ResponseEntity<List<MentorFeedbackDto>> myFeedback(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(mentorService.getFeedbackForStudent(principal.getId()));
    }

    @PostMapping("/feedback/{feedbackId}/read")
    public ResponseEntity<Void> markRead(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID feedbackId) {
        mentorService.markFeedbackRead(principal.getId(), feedbackId);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping
    public ResponseEntity<MessageResponse> deleteAccount(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestBody(required = false) DeleteAccountRequest req,
            @RequestHeader(value = HttpHeaders.AUTHORIZATION, required = false) String authHeader,
            HttpServletRequest httpReq,
            HttpServletResponse httpRes) {
        String accessToken = (authHeader != null && authHeader.startsWith("Bearer "))
                ? authHeader.substring(7).trim()
                : cookieUtil.extractCookie(httpReq, CookieUtil.ACCESS_COOKIE);
        userService.deleteAccount(principal.getId(), req != null ? req.password() : null);
        authService.logout(accessToken, cookieUtil.extractCookie(httpReq, CookieUtil.REFRESH_COOKIE));
        cookieUtil.clearAuthCookies(httpRes);
        return ResponseEntity.ok(new MessageResponse("Account deleted permanently"));
    }
}
