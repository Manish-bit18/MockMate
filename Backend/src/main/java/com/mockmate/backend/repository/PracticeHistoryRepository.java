package com.mockmate.backend.repository;

import com.mockmate.backend.entity.PracticeHistory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PracticeHistoryRepository extends JpaRepository<PracticeHistory, Long> {

    List<PracticeHistory> findByUserIdOrderByCreatedAtDesc(Long userId);
}
