package com.autism.dto;

import java.math.BigDecimal;

public class PredictionResponse {
    private String result;
    private BigDecimal riskScore;
    private String recommendation;

    public String getResult() { return result; }
    public void setResult(String result) { this.result = result; }
    public BigDecimal getRiskScore() { return riskScore; }
    public void setRiskScore(BigDecimal riskScore) { this.riskScore = riskScore; }
    public String getRecommendation() { return recommendation; }
    public void setRecommendation(String recommendation) { this.recommendation = recommendation; }
}
