package com.roro.placement.model;

import jakarta.persistence.*;
import java.time.Instant;
import java.util.UUID;

@Entity
@Table(name = "submissions")
public class Submission {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "problem_id", nullable = false)
    private Problem problem;

    @Column(nullable = false, length = 20)
    private String language;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String code;

    @Column(nullable = false, length = 40)
    private String status;

    @Column(name = "passed_count", nullable = false)
    private int passedCount;

    @Column(name = "total_count", nullable = false)
    private int totalCount;

    @Column(name = "runtime_ms", nullable = false)
    private double runtimeMs;

    @Column(name = "memory_kb", nullable = false)
    private int memoryKb;

    @Column(name = "execution_engine", nullable = false, length = 32)
    private String executionEngine;

    @Column(name = "stdout_log", columnDefinition = "TEXT")
    private String stdoutLog;

    @Column(name = "error_message", columnDefinition = "TEXT")
    private String errorMessage;

    @Column(name = "case_results_json", columnDefinition = "TEXT")
    private String caseResultsJson;

    @Column(name = "is_submit", nullable = false)
    private boolean submit = true;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt = Instant.now();

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Problem getProblem() { return problem; }
    public void setProblem(Problem problem) { this.problem = problem; }

    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }

    public String getCode() { return code; }
    public void setCode(String code) { this.code = code; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public int getPassedCount() { return passedCount; }
    public void setPassedCount(int passedCount) { this.passedCount = passedCount; }

    public int getTotalCount() { return totalCount; }
    public void setTotalCount(int totalCount) { this.totalCount = totalCount; }

    public double getRuntimeMs() { return runtimeMs; }
    public void setRuntimeMs(double runtimeMs) { this.runtimeMs = runtimeMs; }

    public int getMemoryKb() { return memoryKb; }
    public void setMemoryKb(int memoryKb) { this.memoryKb = memoryKb; }

    public String getExecutionEngine() { return executionEngine; }
    public void setExecutionEngine(String executionEngine) { this.executionEngine = executionEngine; }

    public String getStdoutLog() { return stdoutLog; }
    public void setStdoutLog(String stdoutLog) { this.stdoutLog = stdoutLog; }

    public String getErrorMessage() { return errorMessage; }
    public void setErrorMessage(String errorMessage) { this.errorMessage = errorMessage; }

    public String getCaseResultsJson() { return caseResultsJson; }
    public void setCaseResultsJson(String caseResultsJson) { this.caseResultsJson = caseResultsJson; }

    public boolean isSubmit() { return submit; }
    public void setSubmit(boolean submit) { this.submit = submit; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
