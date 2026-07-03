package com.autism.service;

import com.autism.model.GamePerformance;
import com.autism.repository.GamePerformanceRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class GamePerformanceService {
    private final GamePerformanceRepository repository;
    
    public GamePerformanceService(GamePerformanceRepository repository) {
        this.repository = repository;
    }
    
    public GamePerformance savePerformance(GamePerformance performance) {
        return repository.save(performance);
    }
    
    public List<GamePerformance> getUserPerformance(Long userId) {
        return repository.findByUserId(userId);
    }
}
