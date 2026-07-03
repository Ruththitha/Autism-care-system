package com.autism.dto;

public class ScreeningRequest {
    private Long userId;
    private int[] answers;

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }
    public int[] getAnswers() { return answers; }
    public void setAnswers(int[] answers) { this.answers = answers; }
}
