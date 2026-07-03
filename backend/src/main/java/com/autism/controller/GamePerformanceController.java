package com.autism.controller;

import com.autism.model.GamePerformance;
import com.autism.service.GamePerformanceService;
import com.autism.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/performance")
@CrossOrigin(origins = "http://localhost:3000")
public class GamePerformanceController {
    private final GamePerformanceService service;
    private final UserRepository userRepository;
    
    public GamePerformanceController(GamePerformanceService service, UserRepository userRepository) {
        this.service = service;
        this.userRepository = userRepository;
    }
    
    @PostMapping("/save")
    public ResponseEntity<?> savePerformance(@RequestBody GamePerformance performance) {
        if (!userRepository.existsById(performance.getUserId())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not authenticated");
        }
        return ResponseEntity.ok(service.savePerformance(performance));
    }
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<?> getUserPerformance(@PathVariable Long userId) {
        if (!userRepository.existsById(userId)) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not authenticated");
        }
        return ResponseEntity.ok(service.getUserPerformance(userId));
    }
}
