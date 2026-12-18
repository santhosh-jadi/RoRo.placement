package com.roro.placement.service;

import com.roro.placement.model.DailyActivity;
import com.roro.placement.model.User;
import com.roro.placement.repository.DailyActivityRepository;
import com.roro.placement.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.ZoneOffset;

@Service
public class StreakService {

    private final DailyActivityRepository dailyActivityRepository;
    private final UserRepository userRepository;

    public StreakService(DailyActivityRepository dailyActivityRepository, UserRepository userRepository) {
        this.dailyActivityRepository = dailyActivityRepository;
        this.userRepository = userRepository;
    }

    @Transactional
    public void recordActivity(User user, boolean solvedNewProblem, boolean isSubmission) {
        LocalDate today = LocalDate.now(ZoneOffset.UTC);

        DailyActivity activity = dailyActivityRepository.findByUserIdAndActivityDate(user.getId(), today)
                .orElseGet(() -> {
                    DailyActivity da = new DailyActivity();
                    da.setUser(user);
                    da.setActivityDate(today);
                    return da;
                });

        if (solvedNewProblem) {
            activity.setProblemsSolved(activity.getProblemsSolved() + 1);
        }
        if (isSubmission) {
            activity.setSubmissionsCount(activity.getSubmissionsCount() + 1);
        }
        dailyActivityRepository.save(activity);

        if (solvedNewProblem || isSubmission) {
            LocalDate last = user.getLastActiveDate();
            if (last == null) {
                user.setCurrentStreak(1);
            } else if (last.equals(today)) {
                if (user.getCurrentStreak() == 0) {
                    user.setCurrentStreak(1);
                }
            } else if (last.equals(today.minusDays(1))) {
                user.setCurrentStreak(user.getCurrentStreak() + 1);
            } else if (last.isBefore(today.minusDays(1))) {
                user.setCurrentStreak(1);
            }

            if (user.getCurrentStreak() > user.getLongestStreak()) {
                user.setLongestStreak(user.getCurrentStreak());
            }
            user.setLastActiveDate(today);
            userRepository.save(user);
        }
    }
}
