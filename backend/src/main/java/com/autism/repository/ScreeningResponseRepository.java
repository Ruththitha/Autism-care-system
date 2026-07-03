package com.autism.repository;

import com.autism.model.ScreeningResponse;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ScreeningResponseRepository extends JpaRepository<ScreeningResponse, Long> {
    List<ScreeningResponse> findByUserId(Long userId);
}
