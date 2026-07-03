package com.autism.repository;

import com.autism.model.LearningActivity;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LearningActivityRepository extends JpaRepository<LearningActivity, Long> {
    List<LearningActivity> findByRecommendedFor(String recommendedFor);
}
