package com.hireme.backend.dto;

import com.hireme.backend.entity.User;
import lombok.*;

@Getter
@Setter
@AllArgsConstructor
public class JwtResponse {
    private String token;
    private User user;
}
