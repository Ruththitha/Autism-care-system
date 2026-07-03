package com.autism.controller;

import com.autism.dto.PredictionResponse;
import com.autism.dto.ScreeningRequest;
import com.autism.service.ScreeningService;
import com.autism.repository.UserRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/screening")
@CrossOrigin(origins = "http://localhost:3000")
public class ScreeningController {
    private final ScreeningService service;
    private final UserRepository userRepository;
    
    public ScreeningController(ScreeningService service, UserRepository userRepository) {
        this.service = service;
        this.userRepository = userRepository;
    }
    
    @PostMapping("/submit")
    public ResponseEntity<?> submitScreening(@RequestBody ScreeningRequest request) {
        if (!userRepository.existsById(request.getUserId())) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("User not authenticated");
        }
        return ResponseEntity.ok(service.processScreening(request));
    }
}
