package com.roro.placement.dto;

import com.roro.placement.model.FeedbackType;
import com.roro.placement.model.Role;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.UUID;

public class PlatformDtos {

    public record SectionDto(
            String id,
            String name,
            int expectedCount,
            String icon,
            String color,
            String priority,
            String description,
            int displayOrder
    ) {}

    public record PublicTestCaseDto(
            UUID id,
            int caseOrder,
            Object input,
            Object expected,
            List<String> operations,
            List<Object> args,
            String description
    ) {}

    public record AdminTestCaseDto(
            UUID id,
            int caseOrder,
            boolean hidden,
            Object input,
            Object expected,
            List<String> operations,
            List<Object> args,
            Map<String, Object> extraMeta,
            String description
    ) {}

    public record ProblemSummaryDto(
            String id,
            String sectionId,
            int problemOrder,
            String title,
            String difficulty,
            String priority,
            List<String> patterns,
            List<String> companies,
            String fnName,
            boolean classSimulation
    ) {}

    public record ProblemDetailDto(
            String id,
            String sectionId,
            int problemOrder,
            String title,
            String difficulty,
            String priority,
            List<String> patterns,
            List<String> companies,
            String leetcodeUrl,
            String videoUrl,
            String visualizationType,
            String description,
            Object examples,
            Object bruteForce,
            Object optimized,
            Map<String, String> solutions,
            Map<String, String> starterCodes,
            String editorialNotes,
            String fnName,
            boolean classSimulation,
            List<PublicTestCaseDto> sampleTestCases,
            int hiddenTestCaseCount
    ) {}

    public record AdminProblemRequest(
            @NotBlank String id,
            @NotBlank String sectionId,
            int problemOrder,
            @NotBlank String title,
            @NotBlank String difficulty,
            String priority,
            List<String> patterns,
            List<String> companies,
            String leetcodeUrl,
            String videoUrl,
            String visualizationType,
            @NotBlank String description,
            Object examples,
            Object bruteForce,
            Object optimized,
            Map<String, String> solutions,
            Map<String, String> starterCodes,
            String editorialNotes,
            String fnName,
            boolean classSimulation,
            boolean linkedList,
            boolean linkedListMulti,
            boolean tree,
            boolean returnTree,
            boolean returnDirect,
            boolean intersectionList,
            List<AdminTestCaseRequest> testCases
    ) {}

    public record AdminTestCaseRequest(
            int caseOrder,
            boolean hidden,
            Object input,
            Object expected,
            List<String> operations,
            List<Object> args,
            Map<String, Object> extraMeta,
            String description
    ) {}

    public record ProblemProgressDto(
            String problemId,
            boolean solved,
            boolean starred,
            String notes,
            Map<String, String> drafts,
            Instant solvedAt,
            Instant updatedAt
    ) {}

    public record SyncProgressRequest(
            List<String> solvedIds,
            List<String> starredIds,
            Map<String, String> notes,
            Map<String, String> drafts
    ) {}

    public record DailyActivityDto(
            LocalDate date,
            int problemsSolved,
            int submissionsCount
    ) {}

    public record SectionProgressDto(
            String sectionId,
            String sectionName,
            int solved,
            int total
    ) {}

    public record DashboardResponse(
            AuthDtos.UserSummary user,
            int totalProblems,
            int totalSolved,
            int totalStarred,
            int easySolved,
            int easyTotal,
            int mediumSolved,
            int mediumTotal,
            int hardSolved,
            int hardTotal,
            long totalSubmissions,
            long acceptedSubmissions,
            List<SectionProgressDto> sectionBreakdown,
            List<DailyActivityDto> recentActivity,
            List<MentorFeedbackDto> unreadFeedback
    ) {}

    public record MentorFeedbackDto(
            UUID id,
            UUID mentorId,
            String mentorName,
            UUID studentId,
            String studentName,
            String problemId,
            String problemTitle,
            UUID submissionId,
            FeedbackType feedbackType,
            String message,
            boolean read,
            Instant createdAt
    ) {}

    public record CreateMentorFeedbackRequest(
            @NotNull UUID studentId,
            String problemId,
            UUID submissionId,
            FeedbackType feedbackType,
            @NotBlank String message
    ) {}

    public record StudentProgressOverviewDto(
            UUID id,
            String fullName,
            String username,
            String email,
            String avatarUrl,
            String targetCompanies,
            int solvedCount,
            int totalProblems,
            int currentStreak,
            int longestStreak,
            LocalDate lastActiveDate,
            long totalSubmissions,
            long acceptedSubmissions
    ) {}

    public record AdminUserDto(
            UUID id,
            String email,
            String username,
            String fullName,
            Role role,
            boolean emailVerified,
            boolean enabled,
            int currentStreak,
            int longestStreak,
            Instant createdAt
    ) {}

    public record UpdateUserRoleRequest(@NotNull Role role) {}
    public record UpdateUserStatusRequest(boolean enabled) {}
}
