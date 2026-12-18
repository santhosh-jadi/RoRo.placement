package com.roro.placement.repository;

import com.roro.placement.model.Submission;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface SubmissionRepository extends JpaRepository<Submission, UUID> {
    List<Submission> findByUserIdAndProblemIdAndSubmitTrueOrderByCreatedAtDesc(UUID userId, String problemId, Pageable pageable);
    List<Submission> findByUserIdOrderByCreatedAtDesc(UUID userId, Pageable pageable);
    long countByUserId(UUID userId);
    long countByUserIdAndStatus(UUID userId, String status);
}
