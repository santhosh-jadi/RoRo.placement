package com.roro.placement.service;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.roro.placement.dto.AuthDtos.UserSummary;
import com.roro.placement.dto.PlatformDtos.*;
import com.roro.placement.exception.ApiException;
import com.roro.placement.model.*;
import com.roro.placement.repository.*;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.time.ZoneOffset;
import java.util.*;

@Service
public class ProgressService {

    private final UserRepository userRepository;
    private final ProblemRepository problemRepository;
    private final DsaSectionRepository sectionRepository;
    private final UserProblemProgressRepository progressRepository;
    private final SubmissionRepository submissionRepository;
    private final DailyActivityRepository activityRepository;
    private final MentorFeedbackRepository feedbackRepository;
    private final StreakService streakService;
    private final ObjectMapper objectMapper;

    public ProgressService(
            UserRepository userRepository,
            ProblemRepository problemRepository,
            DsaSectionRepository sectionRepository,
            UserProblemProgressRepository progressRepository,
            SubmissionRepository submissionRepository,
            DailyActivityRepository activityRepository,
            MentorFeedbackRepository feedbackRepository,
            StreakService streakService,
            ObjectMapper objectMapper) {
        this.userRepository = userRepository;
        this.problemRepository = problemRepository;
        this.sectionRepository = sectionRepository;
        this.progressRepository = progressRepository;
        this.submissionRepository = submissionRepository;
        this.activityRepository = activityRepository;
        this.feedbackRepository = feedbackRepository;
        this.streakService = streakService;
        this.objectMapper = objectMapper;
    }

    @Transactional(readOnly = true)
    public List<ProblemProgressDto> getUserProgress(UUID userId) {
        return progressRepository.findByUserId(userId).stream()
                .map(this::toDto)
                .toList();
    }

    @Transactional
    public ProblemProgressDto toggleSolved(UUID userId, String problemId, Boolean explicitState) {
        User user = getUser(userId);
        Problem problem = getProblem(problemId);
        UserProblemProgress prog = getOrCreateProgress(user, problem);

        boolean wasSolved = prog.isSolved();
        boolean nextSolved = explicitState != null ? explicitState : !wasSolved;
        prog.setSolved(nextSolved);
        if (nextSolved && !wasSolved) {
            prog.setSolvedAt(Instant.now());
            streakService.recordActivity(user, true, false);
        } else if (!nextSolved) {
            prog.setSolvedAt(null);
        }
        return toDto(progressRepository.save(prog));
    }

    @Transactional
    public ProblemProgressDto toggleStarred(UUID userId, String problemId, Boolean explicitState) {
        User user = getUser(userId);
        Problem problem = getProblem(problemId);
        UserProblemProgress prog = getOrCreateProgress(user, problem);

        boolean nextStarred = explicitState != null ? explicitState : !prog.isStarred();
        prog.setStarred(nextStarred);
        return toDto(progressRepository.save(prog));
    }

    @Transactional
    public ProblemProgressDto updateNotes(UUID userId, String problemId, String notes) {
        User user = getUser(userId);
        Problem problem = getProblem(problemId);
        UserProblemProgress prog = getOrCreateProgress(user, problem);
        prog.setNotes(notes);
        return toDto(progressRepository.save(prog));
    }

    @Transactional
    public ProblemProgressDto updateDraft(UUID userId, String problemId, String language, String code) {
        User user = getUser(userId);
        Problem problem = getProblem(problemId);
        UserProblemProgress prog = getOrCreateProgress(user, problem);
        Map<String, String> drafts = parseDrafts(prog.getDraftsJson());
        drafts.put(language != null ? language.toLowerCase() : "javascript", code != null ? code : "");
        prog.setDraftsJson(writeJson(drafts));
        return toDto(progressRepository.save(prog));
    }

    @Transactional
    public List<ProblemProgressDto> syncFromClient(UUID userId, SyncProgressRequest req) {
        User user = getUser(userId);
        Map<String, Problem> validProblems = new HashMap<>();
        problemRepository.findAll().forEach(p -> validProblems.put(p.getId(), p));

        int newlySolved = 0;
        if (req.solvedIds() != null) {
            for (String pid : req.solvedIds()) {
                Problem p = validProblems.get(pid);
                if (p == null) continue;
                UserProblemProgress prog = getOrCreateProgress(user, p);
                if (!prog.isSolved()) {
                    prog.setSolved(true);
                    prog.setSolvedAt(Instant.now());
                    progressRepository.save(prog);
                    newlySolved++;
                }
            }
        }
        if (newlySolved > 0) {
            streakService.recordActivity(user, true, false);
        }

        if (req.starredIds() != null) {
            for (String pid : req.starredIds()) {
                Problem p = validProblems.get(pid);
                if (p == null) continue;
                UserProblemProgress prog = getOrCreateProgress(user, p);
                if (!prog.isStarred()) {
                    prog.setStarred(true);
                    progressRepository.save(prog);
                }
            }
        }

        if (req.notes() != null) {
            for (Map.Entry<String, String> e : req.notes().entrySet()) {
                Problem p = validProblems.get(e.getKey());
                if (p == null || e.getValue() == null || e.getValue().isBlank()) continue;
                UserProblemProgress prog = getOrCreateProgress(user, p);
                if (prog.getNotes() == null || prog.getNotes().isBlank()) {
                    prog.setNotes(e.getValue());
                    progressRepository.save(prog);
                }
            }
        }

        if (req.drafts() != null) {
            for (Map.Entry<String, String> e : req.drafts().entrySet()) {
                Problem p = validProblems.get(e.getKey());
                if (p == null || e.getValue() == null || e.getValue().isBlank()) continue;
                UserProblemProgress prog = getOrCreateProgress(user, p);
                Map<String, String> drafts = parseDrafts(prog.getDraftsJson());
                drafts.putIfAbsent("javascript", e.getValue());
                prog.setDraftsJson(writeJson(drafts));
                progressRepository.save(prog);
            }
        }

        return getUserProgress(userId);
    }

    @Transactional(readOnly = true)
    public DashboardResponse getDashboard(UUID userId) {
        User user = getUser(userId);
        List<Problem> allProblems = problemRepository.findAllByOrderByProblemOrderAsc();
        List<DsaSection> sections = sectionRepository.findAllByOrderByDisplayOrderAsc();
        List<UserProblemProgress> progressList = progressRepository.findByUserId(userId);

        Set<String> solvedIds = new HashSet<>();
        int totalStarred = 0;
        for (UserProblemProgress p : progressList) {
            if (p.isSolved()) solvedIds.add(p.getProblem().getId());
            if (p.isStarred()) totalStarred++;
        }

        int easyTotal = 0, easySolved = 0;
        int medTotal = 0, medSolved = 0;
        int hardTotal = 0, hardSolved = 0;
        Map<String, int[]> secCounts = new HashMap<>();

        for (Problem prob : allProblems) {
            boolean isSolved = solvedIds.contains(prob.getId());
            String diff = prob.getDifficulty() != null ? prob.getDifficulty().toLowerCase() : "";
            if ("easy".equals(diff)) {
                easyTotal++;
                if (isSolved) easySolved++;
            } else if ("medium".equals(diff)) {
                medTotal++;
                if (isSolved) medSolved++;
            } else if ("hard".equals(diff)) {
                hardTotal++;
                if (isSolved) hardSolved++;
            }
            int[] counts = secCounts.computeIfAbsent(prob.getSection().getId(), k -> new int[2]);
            counts[1]++;
            if (isSolved) counts[0]++;
        }

        List<SectionProgressDto> sectionBreakdown = sections.stream()
                .map(s -> {
                    int[] c = secCounts.getOrDefault(s.getId(), new int[]{0, 0});
                    return new SectionProgressDto(s.getId(), s.getName(), c[0], c[1]);
                })
                .toList();

        LocalDate today = LocalDate.now(ZoneOffset.UTC);
        List<DailyActivityDto> recentActivity = activityRepository
                .findByUserIdAndActivityDateBetweenOrderByActivityDateAsc(userId, today.minusDays(89), today)
                .stream()
                .map(a -> new DailyActivityDto(a.getActivityDate(), a.getProblemsSolved(), a.getSubmissionsCount()))
                .toList();

        List<MentorFeedbackDto> unreadFeedback = feedbackRepository.findByStudentIdOrderByCreatedAtDesc(userId)
                .stream()
                .limit(10)
                .map(f -> new MentorFeedbackDto(
                        f.getId(),
                        f.getMentor().getId(),
                        f.getMentor().getFullName(),
                        f.getStudent().getId(),
                        f.getStudent().getFullName(),
                        f.getProblem() != null ? f.getProblem().getId() : null,
                        f.getProblem() != null ? f.getProblem().getTitle() : null,
                        f.getSubmission() != null ? f.getSubmission().getId() : null,
                        f.getFeedbackType(),
                        f.getMessage(),
                        f.isRead(),
                        f.getCreatedAt()
                ))
                .toList();

        long totalSubmissions = submissionRepository.countByUserId(userId);
        long acceptedSubmissions = submissionRepository.countByUserIdAndStatus(userId, "Accepted");

        return new DashboardResponse(
                UserSummary.from(user),
                allProblems.size(),
                solvedIds.size(),
                totalStarred,
                easySolved, easyTotal,
                medSolved, medTotal,
                hardSolved, hardTotal,
                totalSubmissions,
                acceptedSubmissions,
                sectionBreakdown,
                recentActivity,
                unreadFeedback
        );
    }

    private User getUser(UUID userId) {
        return userRepository.findById(userId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "User not found"));
    }

    private Problem getProblem(String problemId) {
        return problemRepository.findById(problemId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Problem not found: " + problemId));
    }

    private UserProblemProgress getOrCreateProgress(User user, Problem problem) {
        return progressRepository.findByUserIdAndProblemId(user.getId(), problem.getId())
                .orElseGet(() -> {
                    UserProblemProgress p = new UserProblemProgress();
                    p.setUser(user);
                    p.setProblem(problem);
                    return p;
                });
    }

    private ProblemProgressDto toDto(UserProblemProgress p) {
        return new ProblemProgressDto(
                p.getProblem().getId(),
                p.isSolved(),
                p.isStarred(),
                p.getNotes(),
                parseDrafts(p.getDraftsJson()),
                p.getSolvedAt(),
                p.getUpdatedAt()
        );
    }

    private Map<String, String> parseDrafts(String json) {
        if (json == null || json.isBlank()) return new HashMap<>();
        try {
            return objectMapper.readValue(json, new TypeReference<>() {});
        } catch (Exception e) {
            return new HashMap<>();
        }
    }

    private String writeJson(Object obj) {
        try {
            return objectMapper.writeValueAsString(obj);
        } catch (Exception e) {
            return "{}";
        }
    }
}
