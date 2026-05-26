package com.hireme.backend.controller;

import com.hireme.backend.entity.User;
import com.hireme.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/users")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @GetMapping("/profile")
    public ResponseEntity<User> getProfile(Authentication authentication) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found: " + email));
        return ResponseEntity.ok(user);
    }

    @PutMapping("/profile")
    public ResponseEntity<User> updateProfile(Authentication authentication, @RequestBody User profileUpdate) {
        String email = authentication.getName();
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found: " + email));
        
        if (profileUpdate.getFullName() != null) {
            user.setFullName(profileUpdate.getFullName());
        }
        if (profileUpdate.getAvatarUrl() != null) {
            user.setAvatarUrl(profileUpdate.getAvatarUrl());
        }
        if (profileUpdate.getSkills() != null) {
            user.setSkills(profileUpdate.getSkills());
        }
        if (profileUpdate.getXp() != null) {
            user.setXp(profileUpdate.getXp());
        }
        if (profileUpdate.getAccuracy() != null) {
            user.setAccuracy(profileUpdate.getAccuracy());
        }
        if (profileUpdate.getStreak() != null) {
            user.setStreak(profileUpdate.getStreak());
        }
        if (profileUpdate.getRankName() != null) {
            user.setRankName(profileUpdate.getRankName());
        }

        userRepository.save(user);
        return ResponseEntity.ok(user);
    }

    @GetMapping("/leaderboard")
    public ResponseEntity<List<User>> getLeaderboard() {
        List<User> list = userRepository.findAllByOrderByXpDesc();
        return ResponseEntity.ok(list);
    }
}
