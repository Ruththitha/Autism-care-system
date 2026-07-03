package com.autism.service;

import com.autism.model.LearningActivity;
import com.autism.repository.LearningActivityRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class LearningService {
    private final LearningActivityRepository repository;
    
    public LearningService(LearningActivityRepository repository) {
        this.repository = repository;
    }
    
    public List<LearningActivity> getRecommendedActivities(String riskLevel) {
        List<LearningActivity> allActivities = repository.findAll();
        
        switch (riskLevel) {
            case "HIGH_RISK":
                // Return all 9 games for high risk
                return allActivities;
                
            case "MEDIUM_RISK":
                // Return 6 specific games for medium risk
                return allActivities.stream()
                    .filter(activity -> 
                        activity.getId() == 1 || // Social Stories
                        activity.getId() == 2 || // Emotion Recognition
                        activity.getId() == 5 || // Color Matching
                        activity.getId() == 6 || // Shape Sorting
                        activity.getId() == 7 || // Memory Cards
                        activity.getId() == 8    // Pattern Recognition
                    )
                    .collect(java.util.stream.Collectors.toList());
                    
            case "LOW_RISK":
                // Return 3 basic games for low risk
                return allActivities.stream()
                    .filter(activity -> 
                        activity.getId() == 5 || // Color Matching
                        activity.getId() == 6 || // Shape Sorting
                        activity.getId() == 7    // Memory Cards
                    )
                    .collect(java.util.stream.Collectors.toList());
                    
            default:
                return allActivities;
        }
    }
    
    public List<LearningActivity> getAllActivities() {
        return repository.findAll();
    }
}
