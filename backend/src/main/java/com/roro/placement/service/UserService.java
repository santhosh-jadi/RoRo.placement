package com.roro.placement.service;

import com.roro.placement.dto.AuthDtos.*;
import com.roro.placement.exception.ApiException;
import com.roro.placement.model.AuthProvider;
import com.roro.placement.model.User;
import com.roro.placement.repository.UserRepository;
import jakarta.persistence.EntityManager;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Set;
import java.util.UUID;

@Service
public class UserService {

    private static final Set<String> ALLOWED_EXTENSIONS = Set.of("png", "jpg", "jpeg", "webp", "gif");

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final EntityManager entityManager;

    @Value("${app.uploads-dir:./uploads}")
    private String uploadsDir;

    public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder, EntityManager entityManager) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.entityManager = entityManager;
    }

    @Transactional(readOnly = true)
    public UserSummary getCurrentUser(UUID userId) {
        return UserSummary.from(findUser(userId));
    }

    @Transactional
    public UserSummary updateProfile(UUID userId, UpdateProfileRequest req) {
        User user = findUser(userId);
        if (req.fullName() != null && !req.fullName().isBlank()) {
            user.setFullName(req.fullName().trim());
        }
        if (req.bio() != null) {
            user.setBio(req.bio().trim());
        }
        if (req.targetCompanies() != null) {
            user.setTargetCompanies(req.targetCompanies().trim());
        }
        if (req.avatarUrl() != null) {
            user.setAvatarUrl(req.avatarUrl().trim());
        }
        if (req.preferredLanguage() != null && Set.of("cpp", "java", "python", "javascript").contains(req.preferredLanguage().toLowerCase())) {
            user.setPreferredLanguage(req.preferredLanguage().toLowerCase());
        }
        if (req.theme() != null && Set.of("dark", "light").contains(req.theme().toLowerCase())) {
            user.setTheme(req.theme().toLowerCase());
        }
        if (req.dailyGoal() != null && req.dailyGoal() >= 1 && req.dailyGoal() <= 20) {
            user.setDailyGoal(req.dailyGoal());
        }
        if (req.emailNotifications() != null) {
            user.setEmailNotifications(req.emailNotifications());
        }
        return UserSummary.from(userRepository.save(user));
    }

    @Transactional
    public MessageResponse changePassword(UUID userId, ChangePasswordRequest req) {
        AuthService.validatePasswordStrength(req.newPassword());
        User user = findUser(userId);
        if (user.getAuthProvider() == AuthProvider.GOOGLE && (user.getPasswordHash() == null || user.getPasswordHash().isBlank())) {
            user.setPasswordHash(passwordEncoder.encode(req.newPassword()));
            userRepository.save(user);
            return new MessageResponse("Password set successfully for your account.");
        }
        if (!passwordEncoder.matches(req.currentPassword(), user.getPasswordHash())) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Current password is incorrect");
        }
        user.setPasswordHash(passwordEncoder.encode(req.newPassword()));
        userRepository.save(user);
        return new MessageResponse("Password updated successfully");
    }

    @Transactional
    public void deleteAccount(UUID userId, String password) {
        User user = findUser(userId);
        if (user.getAuthProvider() == AuthProvider.LOCAL && user.getPasswordHash() != null && !user.getPasswordHash().isBlank()) {
            if (password == null || !passwordEncoder.matches(password, user.getPasswordHash())) {
                throw new ApiException(HttpStatus.BAD_REQUEST, "Password confirmation failed");
            }
        }
        entityManager.createQuery("DELETE FROM MentorFeedback m WHERE m.student.id = :uid OR m.mentor.id = :uid").setParameter("uid", userId).executeUpdate();
        entityManager.createQuery("DELETE FROM Submission s WHERE s.user.id = :uid").setParameter("uid", userId).executeUpdate();
        entityManager.createQuery("DELETE FROM UserProblemProgress p WHERE p.user.id = :uid").setParameter("uid", userId).executeUpdate();
        entityManager.createQuery("DELETE FROM DailyActivity d WHERE d.user.id = :uid").setParameter("uid", userId).executeUpdate();
        entityManager.createQuery("DELETE FROM VerificationToken v WHERE v.user.id = :uid").setParameter("uid", userId).executeUpdate();
        entityManager.createQuery("DELETE FROM RefreshToken r WHERE r.user.id = :uid").setParameter("uid", userId).executeUpdate();
        userRepository.delete(user);
    }

    @Transactional
    public UserSummary uploadAvatar(UUID userId, MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Avatar image file is required");
        }
        if (file.getSize() > 5 * 1024 * 1024) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Avatar must be smaller than 5MB");
        }

        String originalName = file.getOriginalFilename() != null ? file.getOriginalFilename() : "avatar.png";
        String ext = "";
        int dotIdx = originalName.lastIndexOf('.');
        if (dotIdx >= 0) {
            ext = originalName.substring(dotIdx + 1).toLowerCase();
        }
        if (!ALLOWED_EXTENSIONS.contains(ext)) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Unsupported image format. Allowed: png, jpg, jpeg, webp, gif");
        }

        try {
            Path avatarDir = Paths.get(uploadsDir, "avatars").toAbsolutePath().normalize();
            Files.createDirectories(avatarDir);
            String filename = userId + "-" + UUID.randomUUID() + "." + ext;
            Path target = avatarDir.resolve(filename).normalize();
            if (!target.startsWith(avatarDir)) {
                throw new ApiException(HttpStatus.BAD_REQUEST, "Invalid file path");
            }
            file.transferTo(target);

            User user = findUser(userId);
            user.setAvatarUrl("/uploads/avatars/" + filename);
            return UserSummary.from(userRepository.save(user));
        } catch (IOException ex) {
            throw new ApiException(HttpStatus.INTERNAL_SERVER_ERROR, "Failed to store avatar image");
        }
    }

    private User findUser(UUID userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
    }
}
