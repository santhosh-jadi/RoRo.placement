package com.roro.placement.repository;

import com.roro.placement.model.MentorFeedback;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface MentorFeedbackRepository extends JpaRepository<MentorFeedback, UUID> {
    List<MentorFeedback> findByStudentIdOrderByCreatedAtDesc(UUID studentId);
    List<MentorFeedback> findByMentorIdOrderByCreatedAtDesc(UUID mentorId);
    long countByStudentIdAndReadFalse(UUID studentId);
}
