package com.roro.placement.execution;

import jakarta.validation.constraints.NotBlank;

import java.time.Instant;
import java.util.List;
import java.util.UUID;

public class ExecutionDtos {

    public record RunCodeRequest(
            @NotBlank String problemId,
            @NotBlank String language,
            @NotBlank String code
    ) {}

    public record CaseVerdict(
            int caseNum,
            boolean hidden,
            boolean passed,
            double runtimeMs,
            String input,
            String expected,
            String actual,
            List<String> logs,
            String error
    ) {}

    public record ExecutionResult(
            UUID submissionId,
            String status,
            boolean allPassed,
            int passedCount,
            int totalCount,
            double avgRuntimeMs,
            int memoryKb,
            String executionEngine,
            List<CaseVerdict> results,
            String errorMessage,
            boolean problemMarkedSolved
    ) {}

    public record SubmissionSummaryDto(
            UUID id,
            String problemId,
            String problemTitle,
            String language,
            String status,
            int passedCount,
            int totalCount,
            double runtimeMs,
            int memoryKb,
            String executionEngine,
            String code,
            Instant createdAt
    ) {}
}
