package com.roro.placement.repository;

import com.roro.placement.model.DailyActivity;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface DailyActivityRepository extends JpaRepository<DailyActivity, UUID> {
    Optional<DailyActivity> findByUserIdAndActivityDate(UUID userId, LocalDate activityDate);
    List<DailyActivity> findByUserIdAndActivityDateBetweenOrderByActivityDateAsc(UUID userId, LocalDate start, LocalDate end);
    List<DailyActivity> findByUserIdOrderByActivityDateDesc(UUID userId);
}
