package com.hireme.backend.repository;

import com.hireme.backend.entity.StressDatapoint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface StressDatapointRepository extends JpaRepository<StressDatapoint, Long> {
    List<StressDatapoint> findAllByUserEmailOrderByTimestampAsc(String userEmail);
}
