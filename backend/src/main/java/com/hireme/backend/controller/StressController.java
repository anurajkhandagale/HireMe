package com.hireme.backend.controller;

import com.hireme.backend.entity.StressDatapoint;
import com.hireme.backend.repository.StressDatapointRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/biometrics")
public class StressController {

    @Autowired
    private StressDatapointRepository stressRepository;

    @GetMapping("/stress")
    public ResponseEntity<List<Integer>> getStressHistory(Authentication authentication) {
        String email = authentication.getName();
        List<StressDatapoint> list = stressRepository.findAllByUserEmailOrderByTimestampAsc(email);
        
        if (list.isEmpty()) {
            // Seed initial data points
            List<Integer> initialValues = Arrays.asList(35, 42, 38, 45, 52, 48, 88, 72, 60, 50, 48, 42);
            LocalDateTime now = LocalDateTime.now().minusMinutes(initialValues.size() * 5L);
            list = new ArrayList<>();
            
            for (int i = 0; i < initialValues.size(); i++) {
                StressDatapoint dp = StressDatapoint.builder()
                        .userEmail(email)
                        .stressValue(initialValues.get(i))
                        .timestamp(now.plusMinutes(i * 5L))
                        .build();
                stressRepository.save(dp);
                list.add(dp);
            }
        }
        
        List<Integer> values = list.stream()
                .map(StressDatapoint::getStressValue)
                .collect(Collectors.toList());
        return ResponseEntity.ok(values);
    }

    @PostMapping("/stress")
    public ResponseEntity<StressDatapoint> logStress(Authentication authentication, @RequestBody Integer stressValue) {
        String email = authentication.getName();
        StressDatapoint dp = StressDatapoint.builder()
                .userEmail(email)
                .stressValue(stressValue)
                .timestamp(LocalDateTime.now())
                .build();
        stressRepository.save(dp);
        return ResponseEntity.ok(dp);
    }
}
