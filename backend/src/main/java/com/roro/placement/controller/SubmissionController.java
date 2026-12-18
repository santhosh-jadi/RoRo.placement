package com.roro.placement.controller;

import com.roro.placement.execution.ExecutionDtos.*;
import com.roro.placement.security.UserPrincipal;
import com.roro.placement.service.SubmissionService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/submissions")
public class SubmissionController {

    private final SubmissionService submissionService;

    public SubmissionController(SubmissionService submissionService) {
        this.submissionService = submissionService;
    }

    @PostMapping("/run")
    public ResponseEntity<ExecutionResult> runCode(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody RunCodeRequest req) {
        return ResponseEntity.ok(submissionService.evaluate(principal.getId(), req, false));
    }

    @PostMapping("/submit")
    public ResponseEntity<ExecutionResult> submitCode(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody RunCodeRequest req) {
        return ResponseEntity.ok(submissionService.evaluate(principal.getId(), req, true));
    }

    @GetMapping("/problem/{problemId}")
    public ResponseEntity<List<SubmissionSummaryDto>> getProblemSubmissions(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String problemId) {
        return ResponseEntity.ok(submissionService.getProblemSubmissions(principal.getId(), problemId));
    }

    @GetMapping("/me")
    public ResponseEntity<List<SubmissionSummaryDto>> getMySubmissions(
            @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(submissionService.getMySubmissions(principal.getId()));
    }
}
