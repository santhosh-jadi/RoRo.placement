package com.roro.placement.repository;

import com.roro.placement.model.TestCase;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface TestCaseRepository extends JpaRepository<TestCase, UUID> {
    List<TestCase> findByProblemIdOrderByCaseOrderAsc(String problemId);
    List<TestCase> findByProblemIdAndHiddenFalseOrderByCaseOrderAsc(String problemId);
    void deleteByProblemId(String problemId);
}
