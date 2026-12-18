package com.roro.placement.execution;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.nio.file.*;
import java.util.Comparator;
import java.util.List;
import java.util.concurrent.TimeUnit;

@Component
public class LocalDevSandboxEngine {

    private final DockerSandboxEngine outputParser;

    @Value("${app.execution.timeout-seconds:5}")
    private int timeoutSeconds;

    public LocalDevSandboxEngine(DockerSandboxEngine outputParser) {
        this.outputParser = outputParser;
    }

    public SandboxExecutionOutput execute(String language, String sourceCode) {
        Path workDir = null;
        try {
            workDir = Files.createTempDirectory("roro-localdev-");
            ProcessBuilder runPb;
            switch (language.toLowerCase()) {
                case "javascript" -> {
                    Path f = workDir.resolve("solution.js");
                    Files.writeString(f, sourceCode, StandardCharsets.UTF_8);
                    runPb = new ProcessBuilder("node", f.toAbsolutePath().toString());
                }
                case "python" -> {
                    Path f = workDir.resolve("solution.py");
                    Files.writeString(f, sourceCode, StandardCharsets.UTF_8);
                    runPb = new ProcessBuilder(resolvePythonBin(), f.toAbsolutePath().toString());
                }
                case "java" -> {
                    Path f = workDir.resolve("Main.java");
                    Files.writeString(f, sourceCode, StandardCharsets.UTF_8);
                    Process compile = new ProcessBuilder("javac", f.toAbsolutePath().toString())
                            .directory(workDir.toFile())
                            .redirectErrorStream(true)
                            .start();
                    if (!compile.waitFor(10, TimeUnit.SECONDS)) {
                        compile.destroyForcibly();
                        return new SandboxExecutionOutput("local-dev", "Time Limit Exceeded", 0, "Compilation timed out", List.of());
                    }
                    String compileOut = new String(compile.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
                    if (compile.exitValue() != 0) {
                        return new SandboxExecutionOutput("local-dev", "Compilation Error", 0, compileOut, List.of());
                    }
                    runPb = new ProcessBuilder("java", "-Xmx96m", "-cp", workDir.toAbsolutePath().toString(), "Main");
                }
                case "cpp" -> {
                    Path f = workDir.resolve("solution.cpp");
                    Path exe = workDir.resolve("solution.exe");
                    Files.writeString(f, sourceCode, StandardCharsets.UTF_8);
                    Process compile = new ProcessBuilder("g++", "-O2", "-std=c++17", f.toAbsolutePath().toString(), "-o", exe.toAbsolutePath().toString())
                            .directory(workDir.toFile())
                            .redirectErrorStream(true)
                            .start();
                    if (!compile.waitFor(10, TimeUnit.SECONDS)) {
                        compile.destroyForcibly();
                        return new SandboxExecutionOutput("local-dev", "Time Limit Exceeded", 0, "Compilation timed out", List.of());
                    }
                    String compileOut = new String(compile.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
                    if (compile.exitValue() != 0) {
                        return new SandboxExecutionOutput("local-dev", "Compilation Error", 0, compileOut, List.of());
                    }
                    runPb = new ProcessBuilder(exe.toAbsolutePath().toString());
                }
                default -> throw new IllegalArgumentException("Unsupported language: " + language);
            }

            runPb.directory(workDir.toFile());
            runPb.redirectErrorStream(true);
            Process p = runPb.start();
            boolean ok = p.waitFor(timeoutSeconds, TimeUnit.SECONDS);
            if (!ok) {
                p.destroyForcibly();
                return new SandboxExecutionOutput("local-dev", "Time Limit Exceeded", 0,
                        "Execution exceeded " + timeoutSeconds + "s time limit", List.of());
            }
            String out = new String(p.getInputStream().readAllBytes(), StandardCharsets.UTF_8);
            return outputParser.parseOutput("local-dev", out, p.exitValue(), 16384);
        } catch (Exception ex) {
            return new SandboxExecutionOutput("local-dev", "Runtime Error", 0, ex.getMessage(), List.of());
        } finally {
            if (workDir != null) {
                try (var walk = Files.walk(workDir)) {
                    walk.sorted(Comparator.reverseOrder()).forEach(p -> {
                        try { Files.deleteIfExists(p); } catch (IOException ignored) {}
                    });
                } catch (IOException ignored) {}
            }
        }
    }

    private String resolvePythonBin() {
        try {
            Process p = new ProcessBuilder("python3", "--version").start();
            if (p.waitFor(1, TimeUnit.SECONDS) && p.exitValue() == 0) return "python3";
        } catch (Exception ignored) {}
        return "python";
    }
}
