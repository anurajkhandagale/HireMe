package com.hireme.backend.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "stress_datapoints")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class StressDatapoint {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String userEmail;

    @Column(nullable = false)
    private Integer stressValue;

    @Column(nullable = false)
    private LocalDateTime timestamp;
}
