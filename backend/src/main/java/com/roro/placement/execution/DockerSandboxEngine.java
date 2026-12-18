package com.roro.placement.execution;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.roro.placement.execution.ExecutionDtos.CaseVerdict;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.*;
import java.util.concurrent.TimeUnit;

@Component
public class DockerSandboxEngine {

    private static final Logger log = LoggerFactory.getLogger(DockerSandboxEngine.class);
    private final ObjectMapper objectMapper;

    @Value("${app.execution.timeout-seconds:5}")
    private int timeoutSeconds;

    @Value("${app.execution.memory-limit-mb:128}")
    private int memoryLimitMb;

    @Value("${app.execution.cpu-limit:0.5}")
    private String cpuLimit;

    @Value("${app.execution.docker.java-image:eclipse-temurin:21-alpine}")
    private String javaImage;

    @Value("${app.execution.docker.cpp-image:gcc:13}")
    private String cppImage;

    @Value("${app.execution.docker.python-image:python:3.12-alpine}")
    private String pythonImage;

    @Value("${app.execution.docker.js-image:node:20-alpine}")
    private String jsImage;

    public DockerSandboxEngine(ObjectMapper objectMapper) {
        this.objectMapper = objectMapper;
    }

    public boolean isDockerAvailable() {
        try {
            Process p = new ProcessBuilder("docker", "info", "--format", "{{.ServerVersion}}")
                    .redirectErrorStream(true)
                    .start();
            boolean finished = p.waitFor(2, TimeUnit.SECONDS);
            if (!finished) {
                p.destroyForcibly();
                return false;
            }
            return p.exitValue() == 0;
        } catch (Exception e) {
            return false;
        }
    }

    public SandboxExecutionOutput execute(String language, String sourceCode) {
        String containerName = "roro-sbx-" + UUID.randomUUID().toString().replace("-", "").substring(0, 12);
        Path workDir = null;
        try {
            workDir = Files.createTempDirectory("roro-docker-");
            String fileName;
            String image;
            String innerCmd;

            switch (language.toLowerCase()) {
                case "javascript" -> {
                    fileName = "solution.js";
                    image = jsImage;
                    innerCmd = "node /workspace/solution.js";
                }
                case "python" -> {
                    fileName = "solution.py";
                    image = pythonImage;
                    innerCmd = "python3 /workspace/solution.py";
                }
                case "java" -> {
                    fileName = "Main.java";
                    image = javaImage;
                    innerCmd = "mkdir -p /tmp/out && javac -d /tmp/out /workspace/Main.java && java -Xmx96m -cp /tmp/out Main";
                }
                case "cpp" -> {
                    fileName = "solution.cpp";
                    image = cppImage;
                    innerCmd = "g++ -O2 -std=c++17 /workspace/solution.cpp -o /tmp/a.out && /tmp/a.out";
                }
                default -> throw new IllegalArgumentException("Unsupported language: " + language);
            }

            Files.writeString(workDir.resolve(fileName), sourceCode, StandardCharsets.UTF_8);

            List<String> cmd = List.of(
                    "docker", "run",
                    "--rm",
                    "--name", containerName,
                    "--network", "none",
                    "--read-only",
                    "--tmpfs", "/tmp:rw,exec,nosuid,size=64m",
                    "--memory", memoryLimitMb + "m",
                    "--memory-swap", memoryLimitMb + "m",
                    "--cpus", cpuLimit,
                    "--pids-limit", "64",
                    "--cap-drop", "ALL",
                    "--security-opt", "no-new-privileges",
                    "-v", workDir.toAbsolutePath() + ":/workspace:ro",
                    image,
                    "sh", "-c", innerCmd
            );

            ProcessBuilder pb = new ProcessBuilder(cmd);
            pb.redirectErrorStream(true);
            Process process = pb.start();

            boolean finished = process.waitFor(timeoutSeconds + 3L, TimeUnit.SECONDS);
            if (!finished) {
                process.destroyForcibly();
                forceRemoveContainer(containerName);
                return new SandboxExecutionOutput(
                        "docker",
                        "Time Limit Exceeded",
                        memoryLimitMb * 1024,
                        "Execution exceeded " + timeoutSeconds + "s time limit inside isolated container.",
                        List.of()
                );
            }

            String output = new String(process.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
            int exitCode = process.exitValue();
            return parseOutput("docker", output, exitCode, memoryLimitMb * 512);
        } catch (Exception ex) {
            log.error("Docker sandbox error: {}", ex.getMessage());
            forceRemoveContainer(containerName);
            return new SandboxExecutionOutput("docker", "Runtime Error", 0, ex.getMessage(), List.of());
        } finally {
            forceRemoveContainer(containerName);
            deleteRecursively(workDir);
        }
    }

    public SandboxExecutionOutput parseOutput(String engine, String rawOutput, int exitCode, int approxMemKb) {
        int markerIdx = rawOutput.lastIndexOf("__RORO_JSON__");
        if (markerIdx >= 0) {
            String jsonPart = rawOutput.substring(markerIdx + "__RORO_JSON__".length()).trim();
            int nl = jsonPart.indexOf('\n');
            if (nl >= 0) jsonPart = jsonPart.substring(0, nl).trim();
            try {
                List<Map<String, Object>> parsed = objectMapper.readValue(jsonPart, new TypeReference<>() {});
                List<CaseVerdict> verdicts = new ArrayList<>();
                boolean allPassed = true;
                boolean hasRuntimeErr = false;
                for (Map<String, Object> row : parsed) {
                    boolean passed = Boolean.TRUE.equals(row.get("passed"));
                    if (!passed) allPassed = false;
                    String err = row.get("error") != null ? String.valueOf(row.get("error")) : null;
                    if (err != null) hasRuntimeErr = true;
                    @SuppressWarnings("unchecked")
                    List<String> logs = row.get("logs") instanceof List<?> l
                            ? l.stream().map(String::valueOf).toList() : List.of();

                    verdicts.add(new CaseVerdict(
                            ((Number) row.getOrDefault("caseNum", verdicts.size() + 1)).intValue(),
                            Boolean.TRUE.equals(row.get("hidden")),
                            passed,
                            ((Number) row.getOrDefault("runtimeMs", 0.0)).doubleValue(),
                            String.valueOf(row.getOrDefault("input", "")),
                            String.valueOf(row.getOrDefault("expected", "")),
                            String.valueOf(row.getOrDefault("actual", "")),
                            logs,
                            err
                    ));
                }
                String status = allPassed ? "Accepted" : (hasRuntimeErr ? "Runtime Error" : "Wrong Answer");
                return new SandboxExecutionOutput(engine, status, approxMemKb, null, verdicts);
            } catch (Exception ex) {
                return new SandboxExecutionOutput(engine, "Runtime Error", approxMemKb,
                        "Failed to parse runner output: " + ex.getMessage(), List.of());
            }
        }

        String status = exitCode != 0 ? "Compilation Error" : "Runtime Error";
        if (rawOutput.contains("Traceback") || rawOutput.contains("Exception") || rawOutput.contains("Error:")) {
            status = rawOutput.contains("error:") || rawOutput.contains("javac") ? "Compilation Error" : "Runtime Error";
        }
        String trimmedErr = rawOutput.length() > 1500 ? rawOutput.substring(0, 1500) : rawOutput;
        return new SandboxExecutionOutput(engine, status, approxMemKb, trimmedErr, List.of());
    }

    private void forceRemoveContainer(String containerName) {
        try {
            new ProcessBuilder("docker", "rm", "-f", containerName)
                    .redirectErrorStream(true)
                    .start()
                    .waitFor(2, TimeUnit.SECONDS);
        } catch (Exception ignored) {}
    }

    private void deleteRecursively(Path path) {
        if (path == null) return;
        try {
            if (Files.exists(path)) {
                try (var walk = Files.walk(path)) {
                    walk.sorted(Comparator.reverseOrder()).forEach(p -> {
                        try { Files.deleteIfExists(p); } catch (IOException ignored) {}
                    });
                }
            }
        } catch (IOException ignored) {}
    }
}
