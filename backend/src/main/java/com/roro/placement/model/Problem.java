package com.roro.placement.model;

import jakarta.persistence.*;
import java.time.Instant;

@Entity
@Table(name = "problems")
public class Problem {

    @Id
    @Column(length = 64)
    private String id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "section_id", nullable = false)
    private DsaSection section;

    @Column(name = "problem_order", nullable = false)
    private int problemOrder;

    @Column(nullable = false, length = 255)
    private String title;

    @Column(nullable = false, length = 20)
    private String difficulty;

    @Column(length = 50)
    private String priority;

    @Column(name = "patterns_json", columnDefinition = "TEXT")
    private String patternsJson;

    @Column(name = "companies_json", columnDefinition = "TEXT")
    private String companiesJson;

    @Column(name = "leetcode_url", length = 512)
    private String leetcodeUrl;

    @Column(name = "video_url", length = 512)
    private String videoUrl;

    @Column(name = "visualization_type", length = 64)
    private String visualizationType;

    @Column(nullable = false, columnDefinition = "TEXT")
    private String description;

    @Column(name = "examples_json", columnDefinition = "TEXT")
    private String examplesJson;

    @Column(name = "brute_force_json", columnDefinition = "TEXT")
    private String bruteForceJson;

    @Column(name = "optimized_json", columnDefinition = "TEXT")
    private String optimizedJson;

    @Column(name = "solutions_json", columnDefinition = "TEXT")
    private String solutionsJson;

    @Column(name = "starter_codes_json", columnDefinition = "TEXT")
    private String starterCodesJson;

    @Column(name = "editorial_notes", columnDefinition = "TEXT")
    private String editorialNotes;

    @Column(name = "fn_name", length = 120)
    private String fnName;

    @Column(name = "is_class_simulation", nullable = false)
    private boolean classSimulation;

    @Column(name = "is_linked_list", nullable = false)
    private boolean linkedList;

    @Column(name = "is_linked_list_multi", nullable = false)
    private boolean linkedListMulti;

    @Column(name = "is_tree", nullable = false)
    private boolean tree;

    @Column(name = "return_tree", nullable = false)
    private boolean returnTree;

    @Column(name = "return_direct", nullable = false)
    private boolean returnDirect;

    @Column(name = "is_intersection_list", nullable = false)
    private boolean intersectionList;

    @Column(name = "created_at", nullable = false, updatable = false)
    private Instant createdAt = Instant.now();

    @Column(name = "updated_at", nullable = false)
    private Instant updatedAt = Instant.now();

    @PreUpdate
    public void preUpdate() {
        this.updatedAt = Instant.now();
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public DsaSection getSection() { return section; }
    public void setSection(DsaSection section) { this.section = section; }

    public int getProblemOrder() { return problemOrder; }
    public void setProblemOrder(int problemOrder) { this.problemOrder = problemOrder; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }

    public String getPatternsJson() { return patternsJson; }
    public void setPatternsJson(String patternsJson) { this.patternsJson = patternsJson; }

    public String getCompaniesJson() { return companiesJson; }
    public void setCompaniesJson(String companiesJson) { this.companiesJson = companiesJson; }

    public String getLeetcodeUrl() { return leetcodeUrl; }
    public void setLeetcodeUrl(String leetcodeUrl) { this.leetcodeUrl = leetcodeUrl; }

    public String getVideoUrl() { return videoUrl; }
    public void setVideoUrl(String videoUrl) { this.videoUrl = videoUrl; }

    public String getVisualizationType() { return visualizationType; }
    public void setVisualizationType(String visualizationType) { this.visualizationType = visualizationType; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getExamplesJson() { return examplesJson; }
    public void setExamplesJson(String examplesJson) { this.examplesJson = examplesJson; }

    public String getBruteForceJson() { return bruteForceJson; }
    public void setBruteForceJson(String bruteForceJson) { this.bruteForceJson = bruteForceJson; }

    public String getOptimizedJson() { return optimizedJson; }
    public void setOptimizedJson(String optimizedJson) { this.optimizedJson = optimizedJson; }

    public String getSolutionsJson() { return solutionsJson; }
    public void setSolutionsJson(String solutionsJson) { this.solutionsJson = solutionsJson; }

    public String getStarterCodesJson() { return starterCodesJson; }
    public void setStarterCodesJson(String starterCodesJson) { this.starterCodesJson = starterCodesJson; }

    public String getEditorialNotes() { return editorialNotes; }
    public void setEditorialNotes(String editorialNotes) { this.editorialNotes = editorialNotes; }

    public String getFnName() { return fnName; }
    public void setFnName(String fnName) { this.fnName = fnName; }

    public boolean isClassSimulation() { return classSimulation; }
    public void setClassSimulation(boolean classSimulation) { this.classSimulation = classSimulation; }

    public boolean isLinkedList() { return linkedList; }
    public void setLinkedList(boolean linkedList) { this.linkedList = linkedList; }

    public boolean isLinkedListMulti() { return linkedListMulti; }
    public void setLinkedListMulti(boolean linkedListMulti) { this.linkedListMulti = linkedListMulti; }

    public boolean isTree() { return tree; }
    public void setTree(boolean tree) { this.tree = tree; }

    public boolean isReturnTree() { return returnTree; }
    public void setReturnTree(boolean returnTree) { this.returnTree = returnTree; }

    public boolean isReturnDirect() { return returnDirect; }
    public void setReturnDirect(boolean returnDirect) { this.returnDirect = returnDirect; }

    public boolean isIntersectionList() { return intersectionList; }
    public void setIntersectionList(boolean intersectionList) { this.intersectionList = intersectionList; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }

    public Instant getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(Instant updatedAt) { this.updatedAt = updatedAt; }
}
