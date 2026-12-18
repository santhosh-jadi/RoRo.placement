package com.roro.placement.execution;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.nio.charset.StandardCharsets;
import java.util.*;

@Component
public class Judge0SandboxEngine {

    private final ObjectMapper objectMapper;
    private final DockerSandboxEngine outputParser;
    private final RestTemplate restTemplate = new RestTemplate();

    @Value("${app.execution.judge0.url:}")
    private String judge0Url;

    @Value("${app.execution.judge0.api-key:}")
    private String apiKey;

    @Value("${app.execution.judge0.api-host:}")
    private String apiHost;

    @Value("${app.execution.timeout-seconds:5}")
    private int timeoutSeconds;

    @Value("${app.execution.memory-limit-mb:128}")
    private int memoryLimitMb;

    public Judge0SandboxEngine(ObjectMapper objectMapper, DockerSandboxEngine outputParser) {
        this.objectMapper = objectMapper;
        this.outputParser = outputParser;
    }

    public boolean isConfigured() {
        return judge0Url != null && !judge0Url.isBlank();
    }

    public SandboxExecutionOutput execute(String language, String sourceCode) {
        int languageId = switch (language.toLowerCase()) {
            case "cpp" -> 54;        // C++ (GCC 9.2.0)
            case "java" -> 62;       // Java (OpenJDK 13+)
            case "python" -> 71;     // Python (3.8+)
            case "javascript" -> 63; // JavaScript (Node.js)
            default -> throw new IllegalArgumentException("Unsupported Judge0 language: " + language);
        };

        String endpoint = judge0Url.replaceAll("/+$", "") + "/submissions?base64_encoded=true&wait=true";
        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        if (apiKey != null && !apiKey.isBlank()) {
            headers.set("X-RapidAPI-Key", apiKey);
            headers.set("X-Auth-Token", apiKey);
        }
        if (apiHost != null && !apiHost.isBlank()) {
            headers.set("X-RapidAPI-Host", apiHost);
        }

        Map<String, Object> payload = new LinkedHashMap<>();
        payload.put("language_id", languageId);
        payload.put("source_code", Base64.getEncoder().encodeToString(sourceCode.getBytes(StandardCharsets.UTF_8)));
        payload.put("cpu_time_limit", timeoutSeconds);
        payload.put("wall_time_limit", timeoutSeconds + 2);
        payload.put("memory_limit", memoryLimitMb * 1024);
        payload.put("enable_network", false);

        try {
            ResponseEntity<String> resp = restTemplate.postForEntity(
                    endpoint, new HttpEntity<>(payload, headers), String.class);
            JsonNode root = objectMapper.readTree(resp.getBody());

            int statusId = root.path("status").path("id").asInt(0);
            String statusDesc = root.path("status").path("description").asText("");
            int memoryKb = root.path("memory").asInt(0);

            if (statusId == 5) {
                return new SandboxExecutionOutput("judge0", "Time Limit Exceeded", memoryKb,
                        "Time Limit Exceeded on Judge0 sandbox", List.of());
            }
            if (statusId == 6) {
                String compileOut = decodeB64(root.path("compile_output").asText(""));
                return new SandboxExecutionOutput("judge0", "Compilation Error", memoryKb, compileOut, List.of());
            }

            String stdout = decodeB64(root.path("stdout").asText(""));
            String stderr = decodeB64(root.path("stderr").asText(""));
            String combined = stdout + (stderr.isBlank() ? "" : "\n" + stderr);

            SandboxExecutionOutput parsed = outputParser.parseOutput("judge0", combined, statusId == 3 ? 0 : 1, memoryKb);
            if (parsed.caseVerdicts().isEmpty() && !statusDesc.isBlank() && parsed.errorMessage() == null) {
                return new SandboxExecutionOutput("judge0", statusDesc, memoryKb, combined, List.of());
            }
            return parsed;
        } catch (Exception ex) {
            return new SandboxExecutionOutput("judge0", "Runtime Error", 0,
                    "Judge0 execution request failed: " + ex.getMessage(), List.of());
        }
    }

    private String decodeB64(String b64) {
        if (b64 == null || b64.isBlank()) return "";
        try {
            return new String(Base64.getDecoder().decode(b64.replaceAll("\\s+", "")), StandardCharsets.UTF_8);
        } catch (Exception e) {
            return b64;
        }
    }
}
