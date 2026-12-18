package com.roro.placement.repository;

import com.roro.placement.model.Problem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ProblemRepository extends JpaRepository<Problem, String> {
    List<Problem> findAllByOrderByProblemOrderAsc();
    List<Problem> findBySectionIdOrderByProblemOrderAsc(String sectionId);
    long countByDifficultyIgnoreCase(String difficulty);
}
