package com.roro.placement;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.roro.placement.model.TokenType;
import com.roro.placement.repository.VerificationTokenRepository;
import com.roro.placement.security.CookieUtil;
import jakarta.servlet.http.Cookie;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

import static org.hamcrest.Matchers.*;
import static org.junit.jupiter.api.Assertions.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class AuthSecurityTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private VerificationTokenRepository verificationTokenRepository;

    @Test
    void securitySuiteCoversInvalidLoginDuplicateWeakPasswordSqlInjectionAndUnauthorizedAccess() throws Exception {
        // 1. Unauthorized dashboard access
        mockMvc.perform(get("/api/progress/dashboard"))
                .andExpect(status().isUnauthorized());

        // 2. Weak password rejected
        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "email": "weak@roro.dev",
                                  "fullName": "Weak User",
                                  "password": "password"
                                }
                                """))
                .andExpect(status().isBadRequest());

        // 3. Valid signup without explicit username (auto-generated) sets HttpOnly cookies
        MvcResult regRes = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "email": "alice.sec@roro.dev",
                                  "fullName": "Alice Security",
                                  "password": "StrongPass@123"
                                }
                                """))
                .andExpect(status().isCreated())
                .andExpect(cookie().exists(CookieUtil.ACCESS_COOKIE))
                .andExpect(cookie().httpOnly(CookieUtil.ACCESS_COOKIE, true))
                .andExpect(cookie().exists(CookieUtil.REFRESH_COOKIE))
                .andExpect(cookie().httpOnly(CookieUtil.REFRESH_COOKIE, true))
                .andReturn();

        // 4. Duplicate registration rejected
        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "email": "alice.sec@roro.dev",
                                  "fullName": "Alice Clone",
                                  "password": "StrongPass@123"
                                }
                                """))
                .andExpect(status().isConflict());

        // 5. Invalid login & SQL injection attempt rejected
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"identifier\":\"alice.sec@roro.dev\",\"password\":\"WrongPass@1\"}"))
                .andExpect(status().isUnauthorized());

        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"identifier\":\"' OR '1'='1\",\"password\":\"' OR '1'='1\"}"))
                .andExpect(status().isUnauthorized());

        // 6. Cookie auth + CSRF protection check
        Cookie accessCookie = regRes.getResponse().getCookie(CookieUtil.ACCESS_COOKIE);
        assertNotNull(accessCookie);

        // GET succeeds with HttpOnly cookie
        mockMvc.perform(get("/api/users/me").cookie(accessCookie))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.email").value("alice.sec@roro.dev"))
                .andExpect(jsonPath("$.lastLogin", notNullValue()));

        // Mutating POST with cookie WITHOUT X-XSRF-TOKEN must be blocked (403 Forbidden)
        mockMvc.perform(post("/api/progress/arr_1/solve")
                        .cookie(accessCookie)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"solved\":true}"))
                .andExpect(status().isForbidden());

        // Fetch CSRF token and retry with X-XSRF-TOKEN + XSRF-TOKEN cookie -> 200 OK
        MvcResult csrfRes = mockMvc.perform(get("/api/auth/csrf").cookie(accessCookie))
                .andExpect(status().isOk())
                .andReturn();
        String csrfToken = objectMapper.readTree(csrfRes.getResponse().getContentAsString()).get("token").asText();
        Cookie xsrfCookie = csrfRes.getResponse().getCookie("XSRF-TOKEN");
        assertNotNull(xsrfCookie);

        mockMvc.perform(post("/api/progress/arr_1/solve")
                        .cookie(accessCookie, xsrfCookie)
                        .header("X-XSRF-TOKEN", csrfToken)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"solved\":true}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.solved").value(true));

        // 7. Cross-user isolation: second user cannot see Alice's solved problem
        MvcResult bobRes = mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "email": "bob.sec@roro.dev",
                                  "fullName": "Bob Isolated",
                                  "password": "BobPass@123"
                                }
                                """))
                .andExpect(status().isCreated())
                .andReturn();
        Cookie bobCookie = bobRes.getResponse().getCookie(CookieUtil.ACCESS_COOKIE);

        mockMvc.perform(get("/api/progress/dashboard").cookie(bobCookie))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.totalSolved").value(0));

        // 8. Account deletion permanently deletes Bob's account and clears cookies
        MvcResult bobCsrfRes = mockMvc.perform(get("/api/auth/csrf").cookie(bobCookie)).andReturn();
        String bobCsrf = objectMapper.readTree(bobCsrfRes.getResponse().getContentAsString()).get("token").asText();
        Cookie bobXsrfCookie = bobCsrfRes.getResponse().getCookie("XSRF-TOKEN");

        mockMvc.perform(delete("/api/users/me")
                        .cookie(bobCookie, bobXsrfCookie)
                        .header("X-XSRF-TOKEN", bobCsrf)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"password\":\"BobPass@123\"}"))
                .andExpect(status().isOk())
                .andExpect(cookie().maxAge(CookieUtil.ACCESS_COOKIE, 0));

        mockMvc.perform(get("/api/users/me").cookie(bobCookie))
                .andExpect(status().isUnauthorized());
    }

    @Test
    void passwordResetTokensAreHashedSingleUseAndNeverLeakUnregisteredEmails() throws Exception {
        // Unregistered email returns uniform 200 without devToken
        mockMvc.perform(post("/api/auth/forgot-password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"nobody.here@roro.dev\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.devToken").value(nullValue()));

        // Register dedicated user for password reset test so seeded accounts remain untouched
        mockMvc.perform(post("/api/auth/register")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("""
                                {
                                  "email": "reset.sec@roro.dev",
                                  "fullName": "Reset Tester",
                                  "password": "InitialPass@123"
                                }
                                """))
                .andExpect(status().isCreated());

        // Registered user reset token is hashed in DB (raw token not stored) and single-use
        MvcResult forgotRes = mockMvc.perform(post("/api/auth/forgot-password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"email\":\"reset.sec@roro.dev\"}"))
                .andExpect(status().isOk())
                .andReturn();
        String rawToken = objectMapper.readTree(forgotRes.getResponse().getContentAsString()).get("devToken").asText();
        assertTrue(verificationTokenRepository.findByTokenAndTokenType(rawToken, TokenType.PASSWORD_RESET).isEmpty());

        mockMvc.perform(post("/api/auth/reset-password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"token\":\"" + rawToken + "\",\"newPassword\":\"StudentReset@123\"}"))
                .andExpect(status().isOk());

        // Login works with new password
        mockMvc.perform(post("/api/auth/login")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"identifier\":\"reset.sec@roro.dev\",\"password\":\"StudentReset@123\"}"))
                .andExpect(status().isOk());

        // Second reuse of same token fails
        mockMvc.perform(post("/api/auth/reset-password")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"token\":\"" + rawToken + "\",\"newPassword\":\"StudentReset@456\"}"))
                .andExpect(status().isBadRequest());
    }
}
