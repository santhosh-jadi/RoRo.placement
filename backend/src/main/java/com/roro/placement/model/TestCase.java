package com.roro.placement.model;

import jakarta.persistence.*;
import java.util.UUID;

@Entity
@Table(name = "test_cases")
public class TestCase {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "problem_id", nullable = false)
    private Problem problem;

    @Column(name = "case_order", nullable = false)
    private int caseOrder = 1;

    @Column(name = "is_hidden", nullable = false)
    private boolean hidden = false;

    @Column(name = "input_json", columnDefinition = "TEXT")
    private String inputJson;

    @Column(name = "expected_json", columnDefinition = "TEXT")
    private String expectedJson;

    @Column(name = "operations_json", columnDefinition = "TEXT")
    private String operationsJson;

    @Column(name = "args_json", columnDefinition = "TEXT")
    private String argsJson;

    @Column(name = "extra_meta_json", columnDefinition = "TEXT")
    private String extraMetaJson;

    @Column(length = 255)
    private String description;

    public UUID getId() { return id; }
    public void setId(UUID id) { this.id = id; }

    public Problem getProblem() { return problem; }
    public void setProblem(Problem problem) { this.problem = problem; }

    public int getCaseOrder() { return caseOrder; }
    public void setCaseOrder(int caseOrder) { this.caseOrder = caseOrder; }

    public boolean isHidden() { return hidden; }
    public void setHidden(boolean hidden) { this.hidden = hidden; }

    public String getInputJson() { return inputJson; }
    public void setInputJson(String inputJson) { this.inputJson = inputJson; }

    public String getExpectedJson() { return expectedJson; }
    public void setExpectedJson(String expectedJson) { this.expectedJson = expectedJson; }

    public String getOperationsJson() { return operationsJson; }
    public void setOperationsJson(String operationsJson) { this.operationsJson = operationsJson; }

    public String getArgsJson() { return argsJson; }
    public void setArgsJson(String argsJson) { this.argsJson = argsJson; }

    public String getExtraMetaJson() { return extraMetaJson; }
    public void setExtraMetaJson(String extraMetaJson) { this.extraMetaJson = extraMetaJson; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
}
