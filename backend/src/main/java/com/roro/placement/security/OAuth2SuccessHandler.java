package com.roro.placement.security;

import com.roro.placement.model.AuthProvider;
import com.roro.placement.model.RefreshToken;
import com.roro.placement.model.Role;
import com.roro.placement.model.User;
import com.roro.placement.repository.RefreshTokenRepository;
import com.roro.placement.repository.UserRepository;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.core.Authentication;
import org.springframework.security.oauth2.core.user.OAuth2User;
import org.springframework.security.web.authentication.SimpleUrlAuthenticationSuccessHandler;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.time.Instant;
import java.util.HexFormat;
import java.util.UUID;

@Component
public class OAuth2SuccessHandler extends SimpleUrlAuthenticationSuccessHandler {

    private final UserRepository userRepository;
    private final RefreshTokenRepository refreshTokenRepository;
    private final JwtService jwtService;
    private final CookieUtil cookieUtil;

    @Value("${app.frontend-url:http://localhost:8080}")
    private String frontendUrl;

    public OAuth2SuccessHandler(
            UserRepository userRepository,
            RefreshTokenRepository refreshTokenRepository,
            JwtService jwtService,
            CookieUtil cookieUtil) {
        this.userRepository = userRepository;
        this.refreshTokenRepository = refreshTokenRepository;
        this.jwtService = jwtService;
        this.cookieUtil = cookieUtil;
    }

    @Override
    public void onAuthenticationSuccess(HttpServletRequest request, HttpServletResponse response, Authentication authentication)
            throws IOException {
        OAuth2User oauthUser = (OAuth2User) authentication.getPrincipal();
        String email = oauthUser.getAttribute("email");
        String name = oauthUser.getAttribute("name");
        String sub = oauthUser.getAttribute("sub");
        String picture = oauthUser.getAttribute("picture");

        if (email == null) {
            response.sendRedirect(frontendUrl + "/login.html?oauthError=missing_email");
            return;
        }

        User user = userRepository.findByEmailIgnoreCase(email).orElseGet(() -> {
            User created = new User();
            created.setEmail(email.toLowerCase());
            created.setUsername(generateUniqueUsername(email));
            created.setFullName(name != null ? name : email.split("@")[0]);
            created.setRole(Role.STUDENT);
            created.setAuthProvider(AuthProvider.GOOGLE);
            created.setProviderId(sub);
            created.setEmailVerified(true);
            created.setAvatarUrl(picture);
            return userRepository.save(created);
        });

        if (!user.isEmailVerified()) user.setEmailVerified(true);
        if (picture != null && (user.getAvatarUrl() == null || user.getAvatarUrl().isBlank())) {
            user.setAvatarUrl(picture);
        }
        user.setLastLogin(Instant.now());
        userRepository.save(user);

        String accessToken = jwtService.generateAccessToken(user);
        String refreshToken = jwtService.generateRefreshToken(user);

        RefreshToken rt = new RefreshToken();
        rt.setUser(user);
        rt.setTokenHash(sha256(refreshToken));
        rt.setExpiresAt(Instant.now().plusMillis(jwtService.getRefreshExpirationMs()));
        refreshTokenRepository.save(rt);

        cookieUtil.addAuthCookies(response, accessToken, refreshToken,
                jwtService.getAccessExpirationMs(), jwtService.getRefreshExpirationMs(), true);

        getRedirectStrategy().sendRedirect(request, response, frontendUrl + "/dashboard.html");
    }

    private String generateUniqueUsername(String email) {
        String base = email.split("@")[0].replaceAll("[^a-zA-Z0-9_]", "");
        if (base.isBlank()) base = "learner";
        String candidate = base;
        int suffix = 1;
        while (userRepository.existsByUsernameIgnoreCase(candidate)) {
            candidate = base + suffix++;
        }
        return candidate;
    }

    private String sha256(String raw) {
        try {
            MessageDigest md = MessageDigest.getInstance("SHA-256");
            return HexFormat.of().formatHex(md.digest(raw.getBytes(StandardCharsets.UTF_8)));
        } catch (Exception e) {
            return UUID.randomUUID().toString();
        }
    }
}
