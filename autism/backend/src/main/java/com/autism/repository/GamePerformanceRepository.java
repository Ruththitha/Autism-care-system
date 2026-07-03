package com.autism.repository;

import com.autism.model.GamePerformance;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GamePerformanceRepository extends JpaRepository<GamePerformance, Long> {
    List<GamePerformance> findByUserId(Long userId);
}
