package com.roro.placement.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.roro.placement.config.RedisCacheService;
import com.roro.placement.execution.*;
import com.roro.placement.execution.ExecutionDtos.*;
import com.roro.placement.exception.ApiException;
import com.roro.placement.model.*;
import com.roro.placement.repository.*;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.time.Instant;
import java.util.*;
import java.util.concurrent.Semaphore;
import java.util.concurrent.TimeUnit;

@Service
public class SubmissionService {

    private static final Set<String> SUPPORTED_LANGUAGES = Set.of("javascript", "python", "java", "cpp");

    private final ProblemRepository problemRepository;
    private final TestCaseRepository testCaseRepository;
    private final UserRepository userRepository;
    private final SubmissionRepository submissionRepository;
    private final UserProblemProgressRepository progressRepository;
    private final StreakService streakService;
    private final RedisCacheService cacheService;
    private final HarnessGenerator harnessGenerator;
    private final DockerSandboxEngine dockerEngine;
    private final Judge0SandboxEngine judge0Engine;
    private final LocalDevSandboxEngine localDevEngine;
    private final ObjectMapper objectMapper;
    private final Semaphore executionQueue;

    @Value("${app.execution.engine:auto}")
    private String configuredEngine;

    @Value("${app.execution.allow-local-dev-fallback:false}")
    private boolean allowLocalDevFallback;

    @Value("${app.execution.rate-limit-per-minute:20}")
    private int rateLimitPerMinute;

    public SubmissionService(
            ProblemRepository problemRepository,
            TestCaseRepository testCaseRepository,
            UserRepository userRepository,
            SubmissionRepository submissionRepository,
            UserProblemProgressRepository progressRepository,
            StreakService streakService,
            RedisCacheService cacheService,
            HarnessGenerator harnessGenerator,
            DockerSandboxEngine dockerEngine,
            Judge0SandboxEngine judge0Engine,
            LocalDevSandboxEngine localDevEngine,
            ObjectMapper objectMapper,
            @Value("${app.execution.max-concurrent:4}") int maxConcurrent) {
        this.problemRepository = problemRepository;
        this.testCaseRepository = testCaseRepository;
        this.userRepository = userRepository;
        this.submissionRepository = submissionRepository;
        this.progressRepository = progressRepository;
        this.streakService = streakService;
        this.cacheService = cacheService;
        this.harnessGenerator = harnessGenerator;
        this.dockerEngine = dockerEngine;
        this.judge0Engine = judge0Engine;
        this.localDevEngine = localDevEngine;
        this.objectMapper = objectMapper;
        this.executionQueue = new Semaphore(Math.max(1, maxConcurrent), true);
    }

    @Transactional
    public ExecutionResult evaluate(UUID userId, RunCodeRequest req, boolean isSubmit) {
        String lang = req.language().trim().toLowerCase();
        if (!SUPPORTED_LANGUAGES.contains(lang)) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Unsupported language: " + req.language());
        }
        if (req.code().length() > 65536) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "Code size exceeds 64KB limit");
        }

        if (cacheService.isRateLimited("rate:exec:" + userId, rateLimitPerMinute, Duration.ofMinutes(1))) {
            throw new ApiException(HttpStatus.TOO_MANY_REQUESTS,
                    "Submission rate limit reached (" + rateLimitPerMinute + "/min). Please wait a moment.");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
        Problem problem = problemRepository.findById(req.problemId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Problem not found: " + req.problemId()));

        List<TestCase> cases = isSubmit
                ? testCaseRepository.findByProblemIdOrderByCaseOrderAsc(problem.getId())
                : testCaseRepository.findByProblemIdAndHiddenFalseOrderByCaseOrderAsc(problem.getId());

        if (cases.isEmpty()) {
            throw new ApiException(HttpStatus.BAD_REQUEST, "No test cases configured for problem " + problem.getId());
        }

        String harnessSource = buildHarness(problem, lang, req.code(), cases);

        boolean acquired = false;
        SandboxExecutionOutput sandboxOut;
        try {
            acquired = executionQueue.tryAcquire(10, TimeUnit.SECONDS);
            if (!acquired) {
                throw new ApiException(HttpStatus.SERVICE_UNAVAILABLE, "Execution queue is busy. Please retry shortly.");
            }
            sandboxOut = dispatchToEngine(lang, harnessSource);
        } catch (InterruptedException ie) {
            Thread.currentThread().interrupt();
            throw new ApiException(HttpStatus.SERVICE_UNAVAILABLE, "Execution interrupted");
        } finally {
            if (acquired) executionQueue.release();
        }

        List<CaseVerdict> sanitizedCases = sanitizeHiddenVerdicts(sandboxOut.caseVerdicts());
        int totalCount = sanitizedCases.isEmpty() ? cases.size() : sanitizedCases.size();
        int passedCount = (int) sanitizedCases.stream().filter(CaseVerdict::passed).count();
        boolean allPassed = "Accepted".equals(sandboxOut.overallStatus()) && passedCount == totalCount && totalCount > 0;
        double avgRuntime = sanitizedCases.isEmpty() ? 0.0
                : Math.round((sanitizedCases.stream().mapToDouble(CaseVerdict::runtimeMs).sum() / sanitizedCases.size()) * 100.0) / 100.0;

        String combinedStdout = sanitizedCases.stream()
                .filter(c -> !c.hidden() && c.logs() != null && !c.logs().isEmpty())
                .map(c -> "[Case " + c.caseNum() + "]\n" + String.join("\n", c.logs()))
                .reduce((a, b) -> a + "\n\n" + b)
                .orElse("");

        Submission sub = new Submission();
        sub.setUser(user);
        sub.setProblem(problem);
        sub.setLanguage(lang);
        sub.setCode(req.code());
        sub.setStatus(sandboxOut.overallStatus());
        sub.setPassedCount(passedCount);
        sub.setTotalCount(totalCount);
        sub.setRuntimeMs(avgRuntime);
        sub.setMemoryKb(sandboxOut.memoryKb());
        sub.setExecutionEngine(sandboxOut.engineName());
        sub.setStdoutLog(combinedStdout);
        sub.setErrorMessage(sandboxOut.errorMessage());
        sub.setCaseResultsJson(writeJson(sanitizedCases));
        sub.setSubmit(isSubmit);
        sub = submissionRepository.save(sub);

        boolean markedSolved = false;
        if (isSubmit) {
            boolean newlySolved = false;
            if (allPassed) {
                UserProblemProgress prog = progressRepository.findByUserIdAndProblemId(userId, problem.getId())
                        .orElseGet(() -> {
                            UserProblemProgress p = new UserProblemProgress();
                            p.setUser(user);
                            p.setProblem(problem);
                            return p;
                        });
                if (!prog.isSolved()) {
                    prog.setSolved(true);
                    prog.setSolvedAt(Instant.now());
                    newlySolved = true;
                }
                progressRepository.save(prog);
                markedSolved = true;
            }
            streakService.recordActivity(user, newlySolved, true);
        }

        return new ExecutionResult(
                sub.getId(),
                sub.getStatus(),
                allPassed,
                passedCount,
                totalCount,
                avgRuntime,
                sub.getMemoryKb(),
                sub.getExecutionEngine(),
                sanitizedCases,
                sub.getErrorMessage(),
                markedSolved
        );
    }

    @Transactional(readOnly = true)
    public List<SubmissionSummaryDto> getProblemSubmissions(UUID userId, String problemId) {
        return submissionRepository.findByUserIdAndProblemIdAndSubmitTrueOrderByCreatedAtDesc(
                        userId, problemId, PageRequest.of(0, 20))
                .stream()
                .map(this::toSummary)
                .toList();
    }

    @Transactional(readOnly = true)
    public List<SubmissionSummaryDto> getMySubmissions(UUID userId) {
        return submissionRepository.findByUserIdOrderByCreatedAtDesc(userId, PageRequest.of(0, 30))
                .stream()
                .map(this::toSummary)
                .toList();
    }

    private String buildHarness(Problem problem, String lang, String userCode, List<TestCase> cases) {
        return switch (lang) {
            case "javascript" -> harnessGenerator.generateJsHarness(userCode, harnessGenerator.buildTestsJson(problem, cases));
            case "python" -> harnessGenerator.generatePythonHarness(userCode, harnessGenerator.buildTestsJson(problem, cases));
            case "java" -> harnessGenerator.generateJavaHarness(problem, userCode, cases);
            case "cpp" -> harnessGenerator.generateCppHarness(problem, userCode, cases);
            default -> throw new ApiException(HttpStatus.BAD_REQUEST, "Unsupported language: " + lang);
        };
    }

    private SandboxExecutionOutput dispatchToEngine(String lang, String harnessSource) {
        if ("judge0".equalsIgnoreCase(configuredEngine)) {
            if (!judge0Engine.isConfigured()) {
                throw new ApiException(HttpStatus.SERVICE_UNAVAILABLE, "Judge0 URL is not configured");
            }
            return judge0Engine.execute(lang, harnessSource);
        }
        if ("docker".equalsIgnoreCase(configuredEngine)) {
            if (dockerEngine.isDockerAvailable()) {
                return dockerEngine.execute(lang, harnessSource);
            }
            if (allowLocalDevFallback) {
                return localDevEngine.execute(lang, harnessSource);
            }
            throw new ApiException(HttpStatus.SERVICE_UNAVAILABLE,
                    "Isolated Docker execution daemon is not running and local fallback is disabled.");
        }

        // Auto mode: prefer Judge0 if configured, else Docker if daemon running, else optional local-dev fallback
        if (judge0Engine.isConfigured()) {
            return judge0Engine.execute(lang, harnessSource);
        }
        if (dockerEngine.isDockerAvailable()) {
            return dockerEngine.execute(lang, harnessSource);
        }
        if (allowLocalDevFallback) {
            return localDevEngine.execute(lang, harnessSource);
        }
        throw new ApiException(HttpStatus.SERVICE_UNAVAILABLE,
                "No isolated code execution engine is available. Start Docker Desktop or configure Judge0.");
    }

    private List<CaseVerdict> sanitizeHiddenVerdicts(List<CaseVerdict> raw) {
        List<CaseVerdict> out = new ArrayList<>(raw.size());
        for (CaseVerdict v : raw) {
            if (v.hidden()) {
                out.add(new CaseVerdict(
                        v.caseNum(),
                        true,
                        v.passed(),
                        v.runtimeMs(),
                        "[Hidden Test Case]",
                        "[Hidden]",
                        v.passed() ? "[Matched]" : (v.error() != null ? "Runtime Error" : "[Mismatch]"),
                        List.of(),
                        v.error() != null ? "Runtime error on hidden test case" : null
                ));
            } else {
                out.add(v);
            }
        }
        return out;
    }

    private SubmissionSummaryDto toSummary(Submission s) {
        return new SubmissionSummaryDto(
                s.getId(),
                s.getProblem().getId(),
                s.getProblem().getTitle(),
                s.getLanguage(),
                s.getStatus(),
                s.getPassedCount(),
                s.getTotalCount(),
                s.getRuntimeMs(),
                s.getMemoryKb(),
                s.getExecutionEngine(),
                s.getCode(),
                s.getCreatedAt()
        );
    }

    private String writeJson(Object obj) {
        try {
            return objectMapper.writeValueAsString(obj);
        } catch (Exception e) {
            return "[]";
        }
    }
}
