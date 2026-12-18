package com.roro.placement.controller;

import com.roro.placement.dto.PlatformDtos.*;
import com.roro.placement.service.ProblemService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ProblemController {

    private final ProblemService problemService;

    public ProblemController(ProblemService problemService) {
        this.problemService = problemService;
    }

    @GetMapping("/sections")
    public ResponseEntity<List<SectionDto>> getSections() {
        return ResponseEntity.ok(problemService.getAllSections());
    }

    @GetMapping("/problems")
    public ResponseEntity<List<ProblemSummaryDto>> listProblems(
            @RequestParam(required = false) String section,
            @RequestParam(required = false) String difficulty,
            @RequestParam(required = false) String q) {
        return ResponseEntity.ok(problemService.listProblems(section, difficulty, q));
    }

    @GetMapping("/problems/{id}")
    public ResponseEntity<ProblemDetailDto> getProblem(@PathVariable String id) {
        return ResponseEntity.ok(problemService.getPublicProblemDetail(id));
    }
}
