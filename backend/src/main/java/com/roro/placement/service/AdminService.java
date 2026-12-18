package com.roro.placement.service;

import com.roro.placement.config.RedisCacheService;
import com.roro.placement.dto.PlatformDtos.*;
import com.roro.placement.exception.ApiException;
import com.roro.placement.model.Role;
import com.roro.placement.model.User;
import com.roro.placement.repository.ProblemRepository;
import com.roro.placement.repository.SubmissionRepository;
import com.roro.placement.repository.TestCaseRepository;
import com.roro.placement.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class AdminService {

    private final UserRepository userRepository;
    private final ProblemRepository problemRepository;
    private final TestCaseRepository testCaseRepository;
    private final SubmissionRepository submissionRepository;
    private final RedisCacheService cacheService;

    public AdminService(
            UserRepository userRepository,
            ProblemRepository problemRepository,
            TestCaseRepository testCaseRepository,
            SubmissionRepository submissionRepository,
            RedisCacheService cacheService) {
        this.userRepository = userRepository;
        this.problemRepository = problemRepository;
        this.testCaseRepository = testCaseRepository;
        this.submissionRepository = submissionRepository;
        this.cacheService = cacheService;
    }

    @Transactional(readOnly = true)
    public Map<String, Object> getPlatformStats() {
        Map<String, Object> stats = new LinkedHashMap<>();
        stats.put("totalUsers", userRepository.count());
        stats.put("totalStudents", userRepository.findByRoleOrderByCreatedAtDesc(Role.STUDENT).size());
        stats.put("totalMentors", userRepository.findByRoleOrderByCreatedAtDesc(Role.MENTOR).size());
        stats.put("totalAdmins", userRepository.findByRoleOrderByCreatedAtDesc(Role.ADMIN).size());
        stats.put("totalProblems", problemRepository.count());
        stats.put("totalTestCases", testCaseRepository.count());
        stats.put("totalSubmissions", submissionRepository.count());
        stats.put("redisConnected", cacheService.isRedisAvailable());
        return stats;
    }

    @Transactional(readOnly = true)
    public List<AdminUserDto> listUsers() {
        return userRepository.findAllByOrderByCreatedAtDesc().stream()
                .map(this::toAdminUserDto)
                .toList();
    }

    @Transactional
    public AdminUserDto updateUserRole(UUID userId, Role role) {
        User u = userRepository.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        u.setRole(role);
        return toAdminUserDto(userRepository.save(u));
    }

    @Transactional
    public AdminUserDto updateUserStatus(UUID userId, boolean enabled) {
        User u = userRepository.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        u.setEnabled(enabled);
        return toAdminUserDto(userRepository.save(u));
    }

    private AdminUserDto toAdminUserDto(User u) {
        return new AdminUserDto(
                u.getId(),
                u.getEmail(),
                u.getUsername(),
                u.getFullName(),
                u.getRole(),
                u.isEmailVerified(),
                u.isEnabled(),
                u.getCurrentStreak(),
                u.getLongestStreak(),
                u.getCreatedAt()
        );
    }
}
