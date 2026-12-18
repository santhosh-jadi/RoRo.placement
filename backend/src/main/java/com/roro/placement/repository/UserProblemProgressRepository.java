package com.roro.placement.repository;

import com.roro.placement.model.UserProblemProgress;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface UserProblemProgressRepository extends JpaRepository<UserProblemProgress, UUID> {
    List<UserProblemProgress> findByUserId(UUID userId);
    Optional<UserProblemProgress> findByUserIdAndProblemId(UUID userId, String problemId);
    long countByUserIdAndSolvedTrue(UUID userId);
    long countByUserIdAndStarredTrue(UUID userId);
}
