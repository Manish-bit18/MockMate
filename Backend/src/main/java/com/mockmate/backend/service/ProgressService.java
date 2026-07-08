package com.mockmate.backend.service;

import com.mockmate.backend.dto.ProgressResponse;
import com.mockmate.backend.entity.UserProgress;
import com.mockmate.backend.exception.ResourceNotFoundException;
import com.mockmate.backend.repository.UserProgressRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class ProgressService {

    private static final Logger logger = LoggerFactory.getLogger(ProgressService.class);

    private final UserProgressRepository userProgressRepository;

    public ProgressService(UserProgressRepository userProgressRepository) {
        this.userProgressRepository = userProgressRepository;
    }

    public ProgressResponse getProgress(Long userId) {
        UserProgress progress = userProgressRepository.findByUserId(userId)
                .orElseThrow(() -> new ResourceNotFoundException("Progress", "userId", userId));

        logger.info("Fetched progress for user: {}", userId);
        return toProgressResponse(progress);
    }

    private ProgressResponse toProgressResponse(UserProgress progress) {
        return new ProgressResponse(
                progress.getId(),
                progress.getUser().getId(),
                progress.getTotalInterviews(),
                progress.getAverageScore(),
                progress.getBestScore(),
                progress.getWeakTopics(),
                progress.getStrongTopics()
        );
    }
}
