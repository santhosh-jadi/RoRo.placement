package com.roro.placement.controller;

import com.roro.placement.dto.PlatformDtos.*;
import com.roro.placement.security.UserPrincipal;
import com.roro.placement.service.MentorService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/mentor")
@PreAuthorize("hasAnyRole('MENTOR', 'ADMIN')")
public class MentorController {

    private final MentorService mentorService;

    public MentorController(MentorService mentorService) {
        this.mentorService = mentorService;
    }

    @GetMapping("/students")
    public ResponseEntity<List<StudentProgressOverviewDto>> listStudents() {
        return ResponseEntity.ok(mentorService.listStudents());
    }

    @GetMapping("/students/{studentId}")
    public ResponseEntity<DashboardResponse> getStudentDashboard(@PathVariable UUID studentId) {
        return ResponseEntity.ok(mentorService.getStudentDashboard(studentId));
    }

    @GetMapping("/students/{studentId}/submissions")
    public ResponseEntity<List<Map<String, Object>>> getStudentSubmissions(@PathVariable UUID studentId) {
        List<Map<String, Object>> result = mentorService.getStudentRecentSubmissions(studentId).stream()
                .map(s -> Map.<String, Object>of(
                        "id", s.getId(),
                        "problemId", s.getProblem().getId(),
                        "problemTitle", s.getProblem().getTitle(),
                        "language", s.getLanguage(),
                        "status", s.getStatus(),
                        "passedCount", s.getPassedCount(),
                        "totalCount", s.getTotalCount(),
                        "runtimeMs", s.getRuntimeMs(),
                        "code", s.getCode(),
                        "createdAt", s.getCreatedAt()
                ))
                .toList();
        return ResponseEntity.ok(result);
    }

    @PostMapping("/feedback")
    public ResponseEntity<MentorFeedbackDto> postFeedback(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody CreateMentorFeedbackRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(mentorService.postFeedback(principal.getId(), req));
    }
}
