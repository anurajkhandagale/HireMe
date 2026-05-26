package com.hireme.backend.controller;

import com.hireme.backend.entity.Message;
import com.hireme.backend.repository.MessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.*;

@RestController
@RequestMapping("/api/messages")
public class MessageController {

    @Autowired
    private MessageRepository messageRepository;

    @GetMapping("/history")
    public ResponseEntity<List<Message>> getChatHistory(Authentication authentication, @RequestParam String contact) {
        String email = authentication.getName();
        List<Message> list = messageRepository.findChatHistory(email, contact);
        
        if (list.isEmpty()) {
            // Seed initial data points
            if (contact.equals("Sarah Miller (Interviewer)") || contact.equals("Sarah Miller")) {
                Message m = Message.builder()
                        .sender("Sarah Miller")
                        .recipient(email)
                        .avatar("https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80")
                        .content("Great job in our session today! I am sending over my recommendations to the recruiter.")
                        .timestamp(LocalDateTime.now().minusHours(1))
                        .isInterviewMessage(false)
                        .build();
                messageRepository.save(m);
                list.add(m);
            } else if (contact.equals("AI Recruiter Coach")) {
                Message m = Message.builder()
                        .sender("AI Recruiter Coach")
                        .recipient(email)
                        .avatar("https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=80")
                        .content("Based on your latest Battle Mode score, your readiness index is up 4%. Keep it up!")
                        .timestamp(LocalDateTime.now().minusHours(2))
                        .isInterviewMessage(false)
                        .build();
                messageRepository.save(m);
                list.add(m);
            } else if (contact.equals("DevNinja99 (Rival)") || contact.equals("DevNinja99")) {
                Message m = Message.builder()
                        .sender("DevNinja99")
                        .recipient(email)
                        .avatar("https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80")
                        .content("Insane pathfinding match. That was close! Rematch soon?")
                        .timestamp(LocalDateTime.now().minusDays(1))
                        .isInterviewMessage(false)
                        .build();
                messageRepository.save(m);
                list.add(m);
            }
        }
        
        return ResponseEntity.ok(list);
    }

    @GetMapping("/interview")
    public ResponseEntity<List<Message>> getInterviewHistory() {
        List<Message> list = messageRepository.findAllByIsInterviewMessageTrueOrderByTimestampAsc();
        
        if (list.isEmpty()) {
            // Seed initial data points
            List<Message> seeds = Arrays.asList(
                Message.builder()
                    .sender("Sarah Miller")
                    .avatar("https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80")
                    .content("Hello Alex! Welcome to your Senior Frontend Architecture Interview.")
                    .timestamp(LocalDateTime.now().minusMinutes(10))
                    .isInterviewMessage(true)
                    .build(),
                Message.builder()
                    .sender("Alex Chen")
                    .avatar("https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80")
                    .content("Hi Sarah, glad to be here! Ready to dive in.")
                    .timestamp(LocalDateTime.now().minusMinutes(8))
                    .isInterviewMessage(true)
                    .build(),
                Message.builder()
                    .sender("Sarah Miller")
                    .avatar("https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80")
                    .content("Can you clarify if the input array is always sorted?")
                    .timestamp(LocalDateTime.now().minusMinutes(2))
                    .isInterviewMessage(true)
                    .build()
            );
            messageRepository.saveAll(seeds);
            list.addAll(seeds);
        }
        
        return ResponseEntity.ok(list);
    }
}
