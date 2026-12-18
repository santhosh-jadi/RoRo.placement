package com.roro.placement.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.roro.placement.model.*;
import com.roro.placement.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.core.io.ClassPathResource;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.io.InputStream;
import java.util.*;

@Component
public class DataSeedService implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeedService.class);

    private final DsaSectionRepository sectionRepository;
    private final ProblemRepository problemRepository;
    private final TestCaseRepository testCaseRepository;
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final ObjectMapper objectMapper;

    @Value("${app.seed.enabled:true}")
    private boolean seedEnabled;

    @Value("${app.seed.default-users-enabled:true}")
    private boolean defaultUsersEnabled;

    public DataSeedService(
            DsaSectionRepository sectionRepository,
            ProblemRepository problemRepository,
            TestCaseRepository testCaseRepository,
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            ObjectMapper objectMapper) {
        this.sectionRepository = sectionRepository;
        this.problemRepository = problemRepository;
        this.testCaseRepository = testCaseRepository;
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.objectMapper = objectMapper;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) throws Exception {
        if (!seedEnabled) return;

        seedProblemsIfNeeded();
        if (defaultUsersEnabled) {
            seedDefaultUsersIfNeeded();
        }
    }

    private void seedProblemsIfNeeded() throws Exception {
        if (problemRepository.count() > 0) {
            return;
        }
        ClassPathResource resource = new ClassPathResource("seed/problems-seed.json");
        if (!resource.exists()) {
            log.warn("Seed file seed/problems-seed.json not found on classpath; skipping problem seeding");
            return;
        }

        try (InputStream is = resource.getInputStream()) {
            JsonNode root = objectMapper.readTree(is);
            Map<String, DsaSection> sectionMap = new HashMap<>();

            for (JsonNode sNode : root.path("sections")) {
                String id = sNode.path("id").asText();
                DsaSection section = sectionRepository.findById(id).orElseGet(DsaSection::new);
                section.setId(id);
                section.setName(sNode.path("name").asText());
                section.setExpectedCount(sNode.path("expectedCount").asInt());
                section.setIcon(sNode.path("icon").asText(""));
                section.setColor(sNode.path("color").asText("#6366f1"));
                section.setPriority(sNode.path("priority").asText("★★★"));
                section.setDescription(sNode.path("description").asText(""));
                section.setDisplayOrder(sNode.path("displayOrder").asInt());
                sectionMap.put(id, sectionRepository.save(section));
            }

            List<TestCase> allCases = new ArrayList<>();
            int problemCount = 0;

            for (JsonNode pNode : root.path("problems")) {
                String sectionId = pNode.path("sectionId").asText();
                DsaSection section = sectionMap.get(sectionId);
                if (section == null) continue;

                Problem p = new Problem();
                p.setId(pNode.path("id").asText());
                p.setSection(section);
                p.setProblemOrder(pNode.path("problemOrder").asInt());
                p.setTitle(pNode.path("title").asText());
                p.setDifficulty(pNode.path("difficulty").asText("Medium"));
                p.setPriority(pNode.path("priority").asText("★★★ Must Do"));
                p.setPatternsJson(toJson(pNode.path("patterns")));
                p.setCompaniesJson(toJson(pNode.path("companies")));
                p.setLeetcodeUrl(pNode.path("leetcodeUrl").asText(""));
                p.setVideoUrl(pNode.path("videoUrl").asText(""));
                p.setVisualizationType(pNode.path("visualizationType").asText(""));
                p.setDescription(pNode.path("description").asText(""));
                p.setExamplesJson(toJson(pNode.path("examples")));
                p.setBruteForceJson(toJson(pNode.path("bruteForce")));
                p.setOptimizedJson(toJson(pNode.path("optimized")));
                p.setSolutionsJson(toJson(pNode.path("solutions")));
                p.setStarterCodesJson(toJson(pNode.path("starterCodes")));
                p.setEditorialNotes(pNode.path("editorialNotes").asText(""));
                p.setFnName(pNode.path("fnName").asText("solution"));
                p.setClassSimulation(pNode.path("isClassSimulation").asBoolean(false));
                p.setLinkedList(pNode.path("isLinkedList").asBoolean(false));
                p.setLinkedListMulti(pNode.path("isLinkedListMulti").asBoolean(false));
                p.setTree(pNode.path("isTree").asBoolean(false));
                p.setReturnTree(pNode.path("returnTree").asBoolean(false));
                p.setReturnDirect(pNode.path("returnDirect").asBoolean(false));
                p.setIntersectionList(pNode.path("isIntersectionList").asBoolean(false));

                Problem saved = problemRepository.save(p);
                problemCount++;

                for (JsonNode tcNode : pNode.path("testCases")) {
                    TestCase tc = new TestCase();
                    tc.setProblem(saved);
                    tc.setCaseOrder(tcNode.path("caseOrder").asInt(1));
                    tc.setHidden(tcNode.path("isHidden").asBoolean(false));
                    tc.setInputJson(tcNode.path("input").isMissingNode() || tcNode.path("input").isNull() ? null : toJson(tcNode.path("input")));
                    tc.setExpectedJson(tcNode.path("expected").isMissingNode() ? "null" : toJson(tcNode.path("expected")));
                    tc.setOperationsJson(tcNode.path("operations").isMissingNode() || tcNode.path("operations").isNull() ? null : toJson(tcNode.path("operations")));
                    tc.setArgsJson(tcNode.path("args").isMissingNode() || tcNode.path("args").isNull() ? null : toJson(tcNode.path("args")));
                    tc.setExtraMetaJson(tcNode.path("extraMeta").isMissingNode() || tcNode.path("extraMeta").isNull() ? null : toJson(tcNode.path("extraMeta")));
                    tc.setDescription(tcNode.path("desc").asText(""));
                    allCases.add(tc);
                }
            }

            testCaseRepository.saveAll(allCases);
            log.info("Seeded {} sections, {} DSA problems, and {} test cases", sectionMap.size(), problemCount, allCases.size());
        }
    }

    private void seedDefaultUsersIfNeeded() {
        createDemoUserIfMissing("student@roro.dev", "student_demo", "Aarav Sharma", "Student@123", Role.STUDENT,
                "Final-year CSE student preparing for product-based placements.", "Google, Amazon, Microsoft");
        createDemoUserIfMissing("mentor@roro.dev", "mentor_demo", "Priya Nair", "Mentor@123", Role.MENTOR,
                "Senior Staff Engineer & DSA Placement Mentor.", "Google, Meta");
        createDemoUserIfMissing("admin@roro.dev", "admin_demo", "RoRo Platform Admin", "Admin@123", Role.ADMIN,
                "Platform Administrator managing question bank, test cases, and roles.", "All Top Tech");
    }

    private void createDemoUserIfMissing(
            String email, String username, String fullName, String rawPassword, Role role, String bio, String companies) {
        if (userRepository.existsByEmailIgnoreCase(email)) return;
        User u = new User();
        u.setEmail(email);
        u.setUsername(username);
        u.setFullName(fullName);
        u.setPasswordHash(passwordEncoder.encode(rawPassword));
        u.setRole(role);
        u.setAuthProvider(AuthProvider.LOCAL);
        u.setEmailVerified(true);
        u.setBio(bio);
        u.setTargetCompanies(companies);
        u.setDailyGoal(3);
        userRepository.save(u);
    }

    private String toJson(JsonNode node) {
        try {
            return objectMapper.writeValueAsString(node);
        } catch (Exception e) {
            return "{}";
        }
    }
}
