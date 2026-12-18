package com.roro.placement.controller;

import com.roro.placement.dto.PlatformDtos.*;
import com.roro.placement.security.UserPrincipal;
import com.roro.placement.service.ProgressService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/progress")
public class ProgressController {

    private final ProgressService progressService;

    public ProgressController(ProgressService progressService) {
        this.progressService = progressService;
    }

    @GetMapping
    public ResponseEntity<List<ProblemProgressDto>> getProgress(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(progressService.getUserProgress(principal.getId()));
    }

    @GetMapping("/dashboard")
    public ResponseEntity<DashboardResponse> getDashboard(@AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(progressService.getDashboard(principal.getId()));
    }

    @PostMapping("/sync")
    public ResponseEntity<List<ProblemProgressDto>> syncProgress(
            @AuthenticationPrincipal UserPrincipal principal,
            @RequestBody SyncProgressRequest req) {
        return ResponseEntity.ok(progressService.syncFromClient(principal.getId(), req));
    }

    @PostMapping("/{problemId}/solve")
    public ResponseEntity<ProblemProgressDto> toggleSolved(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String problemId,
            @RequestBody(required = false) Map<String, Boolean> body) {
        Boolean state = body != null ? body.get("solved") : null;
        return ResponseEntity.ok(progressService.toggleSolved(principal.getId(), problemId, state));
    }

    @PostMapping("/{problemId}/star")
    public ResponseEntity<ProblemProgressDto> toggleStarred(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String problemId,
            @RequestBody(required = false) Map<String, Boolean> body) {
        Boolean state = body != null ? body.get("starred") : null;
        return ResponseEntity.ok(progressService.toggleStarred(principal.getId(), problemId, state));
    }

    @PutMapping("/{problemId}/notes")
    public ResponseEntity<ProblemProgressDto> saveNotes(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String problemId,
            @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(progressService.updateNotes(principal.getId(), problemId, body.getOrDefault("notes", "")));
    }

    @PutMapping("/{problemId}/draft")
    public ResponseEntity<ProblemProgressDto> saveDraft(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable String problemId,
            @RequestBody Map<String, String> body) {
        return ResponseEntity.ok(progressService.updateDraft(
                principal.getId(),
                problemId,
                body.getOrDefault("language", "javascript"),
                body.getOrDefault("code", "")
        ));
    }
}
