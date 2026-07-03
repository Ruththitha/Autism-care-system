package com.autism.controller;

import com.autism.model.LearningActivity;
import com.autism.service.LearningService;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/learning")
@CrossOrigin(origins = "http://localhost:3000")
public class LearningController {
    private final LearningService service;
    
    public LearningController(LearningService service) {
        this.service = service;
    }
    
    @GetMapping("/activities")
    public List<LearningActivity> getAllActivities() {
        return service.getAllActivities();
    }
    
    @GetMapping("/recommended/{riskLevel}")
    public List<LearningActivity> getRecommended(@PathVariable String riskLevel) {
        return service.getRecommendedActivities(riskLevel);
    }
}
