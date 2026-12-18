package com.roro.placement.execution;

import com.roro.placement.execution.ExecutionDtos.CaseVerdict;

import java.util.List;

public record SandboxExecutionOutput(
        String engineName,
        String overallStatus,
        int memoryKb,
        String errorMessage,
        List<CaseVerdict> caseVerdicts
) {}
