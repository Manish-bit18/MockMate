package com.mockmate.backend.service;

import com.mockmate.backend.dto.HistoryResponse;
import com.mockmate.backend.entity.PracticeHistory;
import com.mockmate.backend.exception.ResourceNotFoundException;
import com.mockmate.backend.repository.PracticeHistoryRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class HistoryService {

    private static final Logger logger = LoggerFactory.getLogger(HistoryService.class);

    private final PracticeHistoryRepository practiceHistoryRepository;

    public HistoryService(PracticeHistoryRepository practiceHistoryRepository) {
        this.practiceHistoryRepository = practiceHistoryRepository;
    }

    public List<HistoryResponse> getHistory(Long userId) {
        List<PracticeHistory> historyList = practiceHistoryRepository.findByUserIdOrderByCreatedAtDesc(userId);

        return historyList.stream()
                .map(h -> new HistoryResponse(
                        h.getId(),
                        h.getTechnology(),
                        h.getDifficulty(),
                        h.getScore(),
                        h.getCreatedAt()
                ))
                .collect(Collectors.toList());
    }

    public void deleteHistory(Long historyId) {
        PracticeHistory history = practiceHistoryRepository.findById(historyId)
                .orElseThrow(() -> new ResourceNotFoundException("PracticeHistory", "id", historyId));
        practiceHistoryRepository.delete(history);
        logger.info("Practice history deleted: {}", historyId);
    }
}
