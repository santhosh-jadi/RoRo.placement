package com.roro.placement;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.hamcrest.Matchers.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class PlatformIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    void seedLoadsAll140ProblemsAndHidesHiddenTestCases() throws Exception {
        mockMvc.perform(get("/api/sections"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(11)));

        mockMvc.perform(get("/api/problems"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", hasSize(140)));

        mockMvc.perform(get("/api/problems/arr_7"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("arr_7"))
                .andExpect(jsonPath("$.hiddenTestCaseCount", greaterThanOrEqualTo(1)))
                .andExpect(jsonPath("$.sampleTestCases", not(empty())));
    }

    @Test
    void fullAuthLifecycleVerificationResetAndJwtRevocationOnLogout() throws Exception {
        String registerJson = """
                {
                  "email": "test.student@roro.dev",
                  "username": "test_student_1",
                  "fullName": "Test Student",
                  "password": "Password@123"
                }
                """;

        MvcResult regRes = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(registerJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.accessToken", not(emptyString())))
                .andExpect(jsonPath("$.refreshToken", not(emptyString())))
                .andExpect(jsonPath("$.user.role").value("STUDENT"))
                .andExpect(jsonPath("$.user.emailVerified").value(false))
                .andReturn();

        JsonNode regNode = objectMapper.readTree(regRes.getResponse().getContentAsString());
        String accessToken = regNode.get("accessToken").asText();
        String refreshToken = regNode.get("refreshToken").asText();
        String devHint = regNode.get("devActionHint").asText();
        String verifyToken = devHint.replace("verifyToken=", "");

        // Verify email
        mockMvc.perform(get("/api/auth/verify-email").param("token", verifyToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.message", containsString("verified")));

        // Protected endpoint works with token
        mockMvc.perform(get("/api/users/me")
                        .header("Authorization", "Bearer " + accessToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.emailVerified").value(true));

        // Student cannot access Admin or Mentor APIs
        mockMvc.perform(get("/api/admin/stats")
                        .header("Authorization", "Bearer " + accessToken))
                .andExpect(status().isForbidden());

        mockMvc.perform(get("/api/mentor/students")
                        .header("Authorization", "Bearer " + accessToken))
                .andExpect(status().isForbidden());

        // Logout revokes access token in blocklist and revokes refresh token
        mockMvc.perform(post("/api/auth/logout")
                        .header("Authorization", "Bearer " + accessToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"refreshToken\":\"" + refreshToken + "\"}"))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/users/me")
                        .header("Authorization", "Bearer " + accessToken))
                .andExpect(status().isUnauthorized());

        // Forgot password & reset password
        MvcResult forgotRes = mockMvc.perform(post("/api/auth/forgot-password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"test.student@roro.dev\"}"))
                .andExpect(status().isOk())
                .andReturn();
        String resetToken = objectMapper.readTree(forgotRes.getResponse().getContentAsString()).get("devToken").asText();

        mockMvc.perform(post("/api/auth/reset-password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"token\":\"" + resetToken + "\",\"newPassword\":\"NewPass@123\"}"))
                .andExpect(status().isOk());

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"identifier\":\"test.student@roro.dev\",\"password\":\"NewPass@123\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.accessToken", not(emptyString())));
    }

    @Test
    void codeExecutionMasksHiddenCasesAndUpdatesProgressAndStreak() throws Exception {
        String studentToken = loginAs("student@roro.dev", "Student@123");

        String submitPayload = """
                {
                  "problemId": "arr_7",
                  "language": "javascript",
                  "code": "function twoSum(nums, target) { const m = new Map(); for (let i = 0; i < nums.length; i++) { const diff = target - nums[i]; if (m.has(diff)) return [m.get(diff), i]; m.set(nums[i], i); } return []; }"
                }
                """;

        mockMvc.perform(post("/api/submissions/submit")
                        .header("Authorization", "Bearer " + studentToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(submitPayload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("Accepted"))
                .andExpect(jsonPath("$.allPassed").value(true))
                .andExpect(jsonPath("$.problemMarkedSolved").value(true))
                .andExpect(jsonPath("$.results[?(@.hidden == true)].input", everyItem(is("[Hidden Test Case]"))));

        mockMvc.perform(get("/api/progress/dashboard")
                        .header("Authorization", "Bearer " + studentToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalSolved", greaterThanOrEqualTo(1)))
                .andExpect(jsonPath("$.user.currentStreak", greaterThanOrEqualTo(1)));

        // Also verify Java 21 compilation & execution harness
        String javaPayload = """
                {
                  "problemId": "arr_7",
                  "language": "java",
                  "code": "import java.util.*; public class Solution { public int[] twoSum(int[] nums, int target) { Map<Integer,Integer> m = new HashMap<>(); for(int i=0;i<nums.length;i++){ int d = target - nums[i]; if(m.containsKey(d)) return new int[]{m.get(d), i}; m.put(nums[i], i); } return new int[]{}; } }"
                }
                """;
        mockMvc.perform(post("/api/submissions/run")
                        .header("Authorization", "Bearer " + studentToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(javaPayload))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("Accepted"))
                .andExpect(jsonPath("$.allPassed").value(true));
    }

    @Test
    void mentorCanInspectStudentsAndPostFeedbackAndAdminCanManageProblems() throws Exception {
        String mentorToken = loginAs("mentor@roro.dev", "Mentor@123");
        String adminToken = loginAs("admin@roro.dev", "Admin@123");

        MvcResult studentsRes = mockMvc.perform(get("/api/mentor/students")
                        .header("Authorization", "Bearer " + mentorToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$", not(empty())))
                .andReturn();

        String studentId = objectMapper.readTree(studentsRes.getResponse().getContentAsString())
                .get(0).get("id").asText();

        String feedbackJson = """
                {
                  "studentId": "%s",
                  "problemId": "arr_7",
                  "feedbackType": "GUIDANCE",
                  "message": "Great O(N) hash map solution! Try 3Sum next."
                }
                """.formatted(studentId);

        mockMvc.perform(post("/api/mentor/feedback")
                        .header("Authorization", "Bearer " + mentorToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(feedbackJson))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.message", containsString("Great O(N)")));

        // Admin stats & hidden test case inspection
        mockMvc.perform(get("/api/admin/stats")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalProblems").value(140));

        mockMvc.perform(get("/api/admin/problems/arr_7/test-cases")
                        .header("Authorization", "Bearer " + adminToken))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[?(@.hidden == true)]", not(empty())));
    }

    private String loginAs(String email, String password) throws Exception {
        MvcResult res = mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"identifier\":\"" + email + "\",\"password\":\"" + password + "\"}"))
                .andExpect(status().isOk())
                .andReturn();
        return objectMapper.readTree(res.getResponse().getContentAsString()).get("accessToken").asText();
    }
}
