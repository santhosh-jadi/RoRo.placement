package com.roro.placement.service;

import com.roro.placement.dto.PlatformDtos.*;
import com.roro.placement.exception.ApiException;
import com.roro.placement.model.*;
import com.roro.placement.repository.*;
import org.springframework.data.domain.PageRequest;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Service
public class MentorService {

    private final UserRepository userRepository;
    private final ProblemRepository problemRepository;
    private final UserProblemProgressRepository progressRepository;
    private final SubmissionRepository submissionRepository;
    private final MentorFeedbackRepository feedbackRepository;
    private final ProgressService progressService;

    public MentorService(
            UserRepository userRepository,
            ProblemRepository problemRepository,
            UserProblemProgressRepository progressRepository,
            SubmissionRepository submissionRepository,
            MentorFeedbackRepository feedbackRepository,
            ProgressService progressService) {
        this.userRepository = userRepository;
        this.problemRepository = problemRepository;
        this.progressRepository = progressRepository;
        this.submissionRepository = submissionRepository;
        this.feedbackRepository = feedbackRepository;
        this.progressService = progressService;
    }

    @Transactional(readOnly = true)
    public List<StudentProgressOverviewDto> listStudents() {
        int totalProblems = (int) problemRepository.count();
        return userRepository.findByRoleOrderByCreatedAtDesc(Role.STUDENT).stream()
                .map(s -> new StudentProgressOverviewDto(
                        s.getId(),
                        s.getFullName(),
                        s.getUsername(),
                        s.getEmail(),
                        s.getAvatarUrl(),
                        s.getTargetCompanies(),
                        (int) progressRepository.countByUserIdAndSolvedTrue(s.getId()),
                        totalProblems,
                        s.getCurrentStreak(),
                        s.getLongestStreak(),
                        s.getLastActiveDate(),
                        submissionRepository.countByUserId(s.getId()),
                        submissionRepository.countByUserIdAndStatus(s.getId(), "Accepted")
                ))
                .toList();
    }

    @Transactional(readOnly = true)
    public DashboardResponse getStudentDashboard(UUID studentId) {
        User student = userRepository.findById(studentId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Student not found"));
        return progressService.getDashboard(student.getId());
    }

    @Transactional(readOnly = true)
    public List<Submission> getStudentRecentSubmissions(UUID studentId) {
        return submissionRepository.findByUserIdOrderByCreatedAtDesc(studentId, PageRequest.of(0, 25));
    }

    @Transactional
    public MentorFeedbackDto postFeedback(UUID mentorId, CreateMentorFeedbackRequest req) {
        User mentor = userRepository.findById(mentorId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Mentor not found"));
        User student = userRepository.findById(req.studentId())
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Student not found"));

        Problem problem = (req.problemId() != null && !req.problemId().isBlank())
                ? problemRepository.findById(req.problemId()).orElse(null)
                : null;
        Submission submission = req.submissionId() != null
                ? submissionRepository.findById(req.submissionId()).orElse(null)
                : null;

        MentorFeedback fb = new MentorFeedback();
        fb.setMentor(mentor);
        fb.setStudent(student);
        fb.setProblem(problem);
        fb.setSubmission(submission);
        fb.setFeedbackType(req.feedbackType() != null ? req.feedbackType() : FeedbackType.GUIDANCE);
        fb.setMessage(req.message().trim());
        fb = feedbackRepository.save(fb);

        return toDto(fb);
    }

    @Transactional(readOnly = true)
    public List<MentorFeedbackDto> getFeedbackForStudent(UUID studentId) {
        return feedbackRepository.findByStudentIdOrderByCreatedAtDesc(studentId).stream()
                .map(this::toDto)
                .toList();
    }

    @Transactional
    public void markFeedbackRead(UUID studentId, UUID feedbackId) {
        MentorFeedback fb = feedbackRepository.findById(feedbackId)
                .orElseThrow(() -> new ApiException(HttpStatus.NOT_FOUND, "Feedback not found"));
        if (!fb.getStudent().getId().equals(studentId)) {
            throw new ApiException(HttpStatus.FORBIDDEN, "Not your feedback item");
        }
        fb.setRead(true);
        feedbackRepository.save(fb);
    }

    private MentorFeedbackDto toDto(MentorFeedback f) {
        return new MentorFeedbackDto(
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
        );
    }
}
