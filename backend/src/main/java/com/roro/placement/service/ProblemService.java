package com.roro.placement.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.roro.placement.config.RedisCacheService;
import com.roro.placement.dto.PlatformDtos.*;
import com.roro.placement.exception.ApiException;
import com.roro.placement.model.DsaSection;
import com.roro.placement.model.Problem;
import com.roro.placement.model.TestCase;
import com.roro.placement.repository.DsaSectionRepository;
import com.roro.placement.repository.ProblemRepository;
import com.roro.placement.repository.TestCaseRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Duration;
import java.util.*;

@Service
public class ProblemService {

    private static final String CACHE_SECTIONS_KEY = "roro:sections:v1";
    private static final String CACHE_PROBLEM_PREFIX = "roro:problem:public:v1:";

    private final DsaSectionRepository sectionRepository;
    private final ProblemRepository problemRepository;
    private final TestCaseRepository testCaseRepository;
    private final RedisCacheService cacheService;
    private final ObjectMapper objectMapper;

    public ProblemService(
            DsaSectionRepository sectionRepository,
            ProblemRepository problemRepository,
            TestCaseRepository testCaseRepository,
            RedisCacheService cacheService,
            ObjectMapper objectMapper) {
        this.sectionRepository = sectionRepository;
        this.problemRepository = problemRepository;
        this.testCaseRepository = testCaseRepository;
        this.cacheService = cacheService;
        this.objectMapper = objectMapper;
    }

    @Transactional(readOnly = true)
    public List<SectionDto> getAllSections() {
        String cached = cacheService.get(CACHE_SECTIONS_KEY);
        if (cached != null) {
            try {
                return objectMapper.readValue(cached, new TypeReference<>() {});
            } catch (Exception ignored) {}
        }

        List<SectionDto> result = sectionRepository.findAllByOrderByDisplayOrderAsc().stream()
                .map(s -> new SectionDto(
                        s.getId(), s.getName(), s.getExpectedCount(),
                        s.getIcon(), s.getColor(), s.getPriority(),
                        s.getDescription(), s.getDisplayOrder()))
                .toList();

        try {
            cacheService.set(CACHE_SECTIONS_KEY, objectMapper.writeValueAsString(result), Duration.ofMinutes(15));
        } catch (Exception ignored) {}
        return result;
    }

    @Transactional(readOnly = true)
    public List<ProblemSummaryDto> listProblems(String sectionId, String difficulty, String search) {
        List<Problem> base = (sectionId != null && !sectionId.isBlank() && !"all".equalsIgnoreCase(sectionId))
                ? problemRepository.findBySectionIdOrderByProblemOrderAsc(sectionId)
                : problemRepository.findAllByOrderByProblemOrderAsc();

        String q = search != null ? search.trim().toLowerCase() : "";
        return base.stream()
                .filter(p -> difficulty == null || difficulty.isBlank() || "all".equalsIgnoreCase(difficulty)
                        || p.getDifficulty().equalsIgnoreCase(difficulty))
                .filter(p -> q.isEmpty()
                        || p.getTitle().toLowerCase().contains(q)
                        || (p.getPatternsJson() != null && p.getPatternsJson().toLowerCase().contains(q))
                        || (p.getCompaniesJson() != null && p.getCompaniesJson().toLowerCase().contains(q)))
                .map(p -> new ProblemSummaryDto(
                        p.getId(),
                        p.getSection().getId(),
                        p.getProblemOrder(),
                        p.getTitle(),
                        p.getDifficulty(),
                        p.getPriority(),
                        parseStringList(p.getPatternsJson()),
                        parseStringList(p.getCompaniesJson()),
                        p.getFnName(),
                        p.isClassSimulation()))
                .toList();
    }

    @Transactional(readOnly = true)
    public ProblemDetailDto getPublicProblemDetail(String problemId) {
        String cacheKey = CACHE_PROBLEM_PREFIX + problemId;
        String cached = cacheService.get(cacheKey);
        if (cached != null) {
            try {
                return objectMapper.readValue(cached, ProblemDetailDto.class);
            } catch (Exception ignored) {}
        }

        Problem p = problemRepository.findById(problemId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Problem not found: " + problemId));

        List<TestCase> allCases = testCaseRepository.findByProblemIdOrderByCaseOrderAsc(problemId);
        List<PublicTestCaseDto> visibleCases = allCases.stream()
                .filter(tc -> !tc.isHidden())
                .map(tc -> new PublicTestCaseDto(
                        tc.getId(),
                        tc.getCaseOrder(),
                        parseAny(tc.getInputJson()),
                        parseAny(tc.getExpectedJson()),
                        parseStringList(tc.getOperationsJson()),
                        parseObjectList(tc.getArgsJson()),
                        tc.getDescription()))
                .toList();
        int hiddenCount = (int) allCases.stream().filter(TestCase::isHidden).count();

        ProblemDetailDto dto = new ProblemDetailDto(
                p.getId(),
                p.getSection().getId(),
                p.getProblemOrder(),
                p.getTitle(),
                p.getDifficulty(),
                p.getPriority(),
                parseStringList(p.getPatternsJson()),
                parseStringList(p.getCompaniesJson()),
                p.getLeetcodeUrl(),
                p.getVideoUrl(),
                p.getVisualizationType(),
                p.getDescription(),
                parseAny(p.getExamplesJson()),
                parseAny(p.getBruteForceJson()),
                parseAny(p.getOptimizedJson()),
                parseStringMap(p.getSolutionsJson()),
                parseStringMap(p.getStarterCodesJson()),
                p.getEditorialNotes(),
                p.getFnName(),
                p.isClassSimulation(),
                visibleCases,
                hiddenCount
        );

        try {
            cacheService.set(cacheKey, objectMapper.writeValueAsString(dto), Duration.ofMinutes(15));
        } catch (Exception ignored) {}
        return dto;
    }

    @Transactional(readOnly = true)
    public List<AdminTestCaseDto> getAdminTestCases(String problemId) {
        if (!problemRepository.existsById(problemId)) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Problem not found: " + problemId);
        }
        return testCaseRepository.findByProblemIdOrderByCaseOrderAsc(problemId).stream()
                .map(tc -> new AdminTestCaseDto(
                        tc.getId(),
                        tc.getCaseOrder(),
                        tc.isHidden(),
                        parseAny(tc.getInputJson()),
                        parseAny(tc.getExpectedJson()),
                        parseStringList(tc.getOperationsJson()),
                        parseObjectList(tc.getArgsJson()),
                        parseObjectMap(tc.getExtraMetaJson()),
                        tc.getDescription()))
                .toList();
    }

    @Transactional
    public ProblemDetailDto upsertProblem(AdminProblemRequest req, boolean createOnly) {
        if (createOnly && problemRepository.existsById(req.id())) {
            throw new ApiException(HttpStatus.CONFLICT, "Problem ID already exists: " + req.id());
        }
        DsaSection section = sectionRepository.findById(req.sectionId())
                .orElseThrow(() -> new ApiException(HttpStatus.BAD_REQUEST, "Unknown sectionId: " + req.sectionId()));

        Problem p = problemRepository.findById(req.id()).orElseGet(Problem::new);
        p.setId(req.id().trim());
        p.setSection(section);
        p.setProblemOrder(req.problemOrder() > 0 ? req.problemOrder() : (int) problemRepository.count() + 1);
        p.setTitle(req.title().trim());
        p.setDifficulty(req.difficulty());
        p.setPriority(req.priority() != null ? req.priority() : "★★ Recommended");
        p.setPatternsJson(writeJson(req.patterns() != null ? req.patterns() : List.of()));
        p.setCompaniesJson(writeJson(req.companies() != null ? req.companies() : List.of()));
        p.setLeetcodeUrl(req.leetcodeUrl());
        p.setVideoUrl(req.videoUrl());
        p.setVisualizationType(req.visualizationType());
        p.setDescription(req.description());
        p.setExamplesJson(writeJson(req.examples() != null ? req.examples() : List.of()));
        p.setBruteForceJson(writeJson(req.bruteForce() != null ? req.bruteForce() : Map.of()));
        p.setOptimizedJson(writeJson(req.optimized() != null ? req.optimized() : Map.of()));
        p.setSolutionsJson(writeJson(req.solutions() != null ? req.solutions() : Map.of()));
        p.setStarterCodesJson(writeJson(req.starterCodes() != null ? req.starterCodes() : Map.of()));
        p.setEditorialNotes(req.editorialNotes());
        p.setFnName(req.fnName() != null && !req.fnName().isBlank() ? req.fnName() : "solution");
        p.setClassSimulation(req.classSimulation());
        p.setLinkedList(req.linkedList());
        p.setLinkedListMulti(req.linkedListMulti());
        p.setTree(req.tree());
        p.setReturnTree(req.returnTree());
        p.setReturnDirect(req.returnDirect());
        p.setIntersectionList(req.intersectionList());

        Problem saved = problemRepository.save(p);

        if (req.testCases() != null) {
            testCaseRepository.deleteByProblemId(saved.getId());
            List<TestCase> cases = new ArrayList<>();
            int idx = 1;
            for (AdminTestCaseRequest tcReq : req.testCases()) {
                TestCase tc = new TestCase();
                tc.setProblem(saved);
                tc.setCaseOrder(tcReq.caseOrder() > 0 ? tcReq.caseOrder() : idx);
                tc.setHidden(tcReq.hidden());
                tc.setInputJson(tcReq.input() != null ? writeJson(tcReq.input()) : null);
                tc.setExpectedJson(writeJson(tcReq.expected()));
                tc.setOperationsJson(tcReq.operations() != null ? writeJson(tcReq.operations()) : null);
                tc.setArgsJson(tcReq.args() != null ? writeJson(tcReq.args()) : null);
                tc.setExtraMetaJson(tcReq.extraMeta() != null ? writeJson(tcReq.extraMeta()) : null);
                tc.setDescription(tcReq.description());
                cases.add(tc);
                idx++;
            }
            testCaseRepository.saveAll(cases);
        }

        cacheService.delete(CACHE_PROBLEM_PREFIX + saved.getId());
        cacheService.delete(CACHE_SECTIONS_KEY);
        return getPublicProblemDetail(saved.getId());
    }

    @Transactional
    public void deleteProblem(String problemId) {
        if (!problemRepository.existsById(problemId)) {
            throw new ApiException(HttpStatus.NOT_FOUND, "Problem not found: " + problemId);
        }
        testCaseRepository.deleteByProblemId(problemId);
        problemRepository.deleteById(problemId);
        cacheService.delete(CACHE_PROBLEM_PREFIX + problemId);
    }

    private List<String> parseStringList(String json) {
        if (json == null || json.isBlank()) return List.of();
        try {
            return objectMapper.readValue(json, new TypeReference<>() {});
        } catch (Exception e) {
            return List.of();
        }
    }

    private List<Object> parseObjectList(String json) {
        if (json == null || json.isBlank()) return List.of();
        try {
            return objectMapper.readValue(json, new TypeReference<>() {});
        } catch (Exception e) {
            return List.of();
        }
    }

    private Map<String, String> parseStringMap(String json) {
        if (json == null || json.isBlank()) return Map.of();
        try {
            return objectMapper.readValue(json, new TypeReference<>() {});
        } catch (Exception e) {
            return Map.of();
        }
    }

    private Map<String, Object> parseObjectMap(String json) {
        if (json == null || json.isBlank()) return Map.of();
        try {
            return objectMapper.readValue(json, new TypeReference<>() {});
        } catch (Exception e) {
            return Map.of();
        }
    }

    private Object parseAny(String json) {
        if (json == null || json.isBlank()) return null;
        try {
            return objectMapper.readValue(json, Object.class);
        } catch (Exception e) {
            return json;
        }
    }

    private String writeJson(Object obj) {
        try {
            return objectMapper.writeValueAsString(obj);
        } catch (Exception e) {
            return "null";
        }
    }
}
