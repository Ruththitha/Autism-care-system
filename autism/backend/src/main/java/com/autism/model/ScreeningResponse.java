package com.autism.model;

import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "screening_responses")
public class ScreeningResponse {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(name = "user_id")
    private Long userId;
    
    private Integer q1, q2, q3, q4, q5, q6, q7, q8, q9, q10;
    private Integer q11, q12, q13, q14, q15, q16, q17, q18, q19, q20;
    
    private String predictionResult;
    private BigDecimal riskScore;
    private LocalDateTime createdAt = LocalDateTime.now();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public Integer getQ1() { return q1; }
    public void setQ1(Integer q1) { this.q1 = q1; }
    public Integer getQ2() { return q2; }
    public void setQ2(Integer q2) { this.q2 = q2; }
    public Integer getQ3() { return q3; }
    public void setQ3(Integer q3) { this.q3 = q3; }
    public Integer getQ4() { return q4; }
    public void setQ4(Integer q4) { this.q4 = q4; }
    public Integer getQ5() { return q5; }
    public void setQ5(Integer q5) { this.q5 = q5; }
    public Integer getQ6() { return q6; }
    public void setQ6(Integer q6) { this.q6 = q6; }
    public Integer getQ7() { return q7; }
    public void setQ7(Integer q7) { this.q7 = q7; }
    public Integer getQ8() { return q8; }
    public void setQ8(Integer q8) { this.q8 = q8; }
    public Integer getQ9() { return q9; }
    public void setQ9(Integer q9) { this.q9 = q9; }
    public Integer getQ10() { return q10; }
    public void setQ10(Integer q10) { this.q10 = q10; }
    public Integer getQ11() { return q11; }
    public void setQ11(Integer q11) { this.q11 = q11; }
    public Integer getQ12() { return q12; }
    public void setQ12(Integer q12) { this.q12 = q12; }
    public Integer getQ13() { return q13; }
    public void setQ13(Integer q13) { this.q13 = q13; }
    public Integer getQ14() { return q14; }
    public void setQ14(Integer q14) { this.q14 = q14; }
    public Integer getQ15() { return q15; }
    public void setQ15(Integer q15) { this.q15 = q15; }
    public Integer getQ16() { return q16; }
    public void setQ16(Integer q16) { this.q16 = q16; }
    public Integer getQ17() { return q17; }
    public void setQ17(Integer q17) { this.q17 = q17; }
    public Integer getQ18() { return q18; }
    public void setQ18(Integer q18) { this.q18 = q18; }
    public Integer getQ19() { return q19; }
    public void setQ19(Integer q19) { this.q19 = q19; }
    public Integer getQ20() { return q20; }
    public void setQ20(Integer q20) { this.q20 = q20; }
    public String getPredictionResult() { return predictionResult; }
    public void setPredictionResult(String predictionResult) { this.predictionResult = predictionResult; }
    public BigDecimal getRiskScore() { return riskScore; }
    public void setRiskScore(BigDecimal riskScore) { this.riskScore = riskScore; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
