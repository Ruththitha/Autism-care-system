package com.autism.service;

import com.autism.dto.PredictionResponse;
import com.autism.dto.ScreeningRequest;
import com.autism.model.ScreeningResponse;
import com.autism.model.User;
import com.autism.repository.ScreeningResponseRepository;
import com.autism.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

@Service
public class ScreeningService {
    private final ScreeningResponseRepository repository;
    private final UserRepository userRepository;
    private final RestTemplate restTemplate = new RestTemplate();
    
    @Value("${ml.model.url}")
    private String mlModelUrl;
    
    public ScreeningService(ScreeningResponseRepository repository, UserRepository userRepository) {
        this.repository = repository;
        this.userRepository = userRepository;
    }
    
    public PredictionResponse processScreening(ScreeningRequest request) {
        User user = userRepository.findById(request.getUserId())
            .orElseGet(() -> {
                User newUser = new User();
                newUser.setUsername("user" + request.getUserId());
                newUser.setPassword("password");
                newUser.setEmail("user" + request.getUserId() + "@example.com");
                return userRepository.save(newUser);
            });
        
        Map<String, int[]> payload = new HashMap<>();
        payload.put("answers", request.getAnswers());
        
        Map<String, Object> mlResponse = restTemplate.postForObject(mlModelUrl, payload, Map.class);
        
        ScreeningResponse response = new ScreeningResponse();
        response.setUserId(user.getId());
        int[] answers = request.getAnswers();
        response.setQ1(answers[0]); response.setQ2(answers[1]); response.setQ3(answers[2]);
        response.setQ4(answers[3]); response.setQ5(answers[4]); response.setQ6(answers[5]);
        response.setQ7(answers[6]); response.setQ8(answers[7]); response.setQ9(answers[8]);
        response.setQ10(answers[9]); response.setQ11(answers[10]); response.setQ12(answers[11]);
        response.setQ13(answers[12]); response.setQ14(answers[13]); response.setQ15(answers[14]);
        response.setQ16(answers[15]); response.setQ17(answers[16]); response.setQ18(answers[17]);
        response.setQ19(answers[18]); response.setQ20(answers[19]);
        
        String result = (String) mlResponse.get("prediction");
        double score = ((Number) mlResponse.get("risk_score")).doubleValue();
        
        response.setPredictionResult(result);
        response.setRiskScore(BigDecimal.valueOf(score));
        repository.save(response);
        
        PredictionResponse predictionResponse = new PredictionResponse();
        predictionResponse.setResult(result);
        predictionResponse.setRiskScore(BigDecimal.valueOf(score));
        predictionResponse.setRecommendation(getRecommendation(result));
        
        return predictionResponse;
    }
    
    private String getRecommendation(String result) {
        return switch (result) {
            case "HIGH_RISK" -> "Consult a specialist. Personalized learning activities recommended.";
            case "MEDIUM_RISK" -> "Monitor progress. Engage in social and cognitive games.";
            default -> "Continue regular activities. Maintain healthy development.";
        };
    }
}
