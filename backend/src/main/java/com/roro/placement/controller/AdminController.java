package com.roro.placement.controller;

import com.roro.placement.dto.PlatformDtos.*;
import com.roro.placement.service.AdminService;
import com.roro.placement.service.ProblemService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final AdminService adminService;
    private final ProblemService problemService;

    public AdminController(AdminService adminService, ProblemService problemService) {
        this.adminService = adminService;
        this.problemService = problemService;
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats() {
        return ResponseEntity.ok(adminService.getPlatformStats());
    }

    @GetMapping("/users")
    public ResponseEntity<List<AdminUserDto>> listUsers() {
        return ResponseEntity.ok(adminService.listUsers());
    }

    @PatchMapping("/users/{userId}/role")
    public ResponseEntity<AdminUserDto> updateUserRole(
            @PathVariable UUID userId,
            @Valid @RequestBody UpdateUserRoleRequest req) {
        return ResponseEntity.ok(adminService.updateUserRole(userId, req.role()));
    }

    @PatchMapping("/users/{userId}/status")
    public ResponseEntity<AdminUserDto> updateUserStatus(
            @PathVariable UUID userId,
            @RequestBody UpdateUserStatusRequest req) {
        return ResponseEntity.ok(adminService.updateUserStatus(userId, req.enabled()));
    }

    @GetMapping("/problems/{problemId}/test-cases")
    public ResponseEntity<List<AdminTestCaseDto>> getProblemTestCases(@PathVariable String problemId) {
        return ResponseEntity.ok(problemService.getAdminTestCases(problemId));
    }

    @PostMapping("/problems")
    public ResponseEntity<ProblemDetailDto> createProblem(@Valid @RequestBody AdminProblemRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(problemService.upsertProblem(req, true));
    }

    @PutMapping("/problems/{problemId}")
    public ResponseEntity<ProblemDetailDto> updateProblem(
            @PathVariable String problemId,
            @Valid @RequestBody AdminProblemRequest req) {
        AdminProblemRequest normalized = new AdminProblemRequest(
                problemId, req.sectionId(), req.problemOrder(), req.title(), req.difficulty(),
                req.priority(), req.patterns(), req.companies(), req.leetcodeUrl(), req.videoUrl(),
                req.visualizationType(), req.description(), req.examples(), req.bruteForce(),
                req.optimized(), req.solutions(), req.starterCodes(), req.editorialNotes(),
                req.fnName(), req.classSimulation(), req.linkedList(), req.linkedListMulti(),
                req.tree(), req.returnTree(), req.returnDirect(), req.intersectionList(),
                req.testCases()
        );
        return ResponseEntity.ok(problemService.upsertProblem(normalized, false));
    }

    @DeleteMapping("/problems/{problemId}")
    public ResponseEntity<Void> deleteProblem(@PathVariable String problemId) {
        problemService.deleteProblem(problemId);
        return ResponseEntity.noContent().build();
    }
}
