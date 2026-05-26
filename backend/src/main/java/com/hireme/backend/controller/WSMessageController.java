package com.hireme.backend.controller;

import com.hireme.backend.dto.MessageDto;
import com.hireme.backend.dto.WhiteboardDto;
import com.hireme.backend.entity.Message;
import com.hireme.backend.repository.MessageRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import java.time.LocalDateTime;
import java.util.concurrent.*;

@Controller
public class WSMessageController {

    @Autowired
    private SimpMessagingTemplate messagingTemplate;

    @Autowired
    private MessageRepository messageRepository;

    private final ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(2);

    @MessageMapping("/chat.send")
    public void receiveMessage(MessageDto dto) {
        // 1. Save user's message to database
        Message message = Message.builder()
                .sender(dto.getSender())
                .recipient(dto.getRecipient())
                .avatar(dto.getAvatar())
                .content(dto.getContent())
                .timestamp(LocalDateTime.now())
                .isInterviewMessage(dto.isInterviewMessage())
                .build();
        messageRepository.save(message);

        // 2. Broadcast the message to subscribers
        if (dto.isInterviewMessage()) {
            messagingTemplate.convertAndSend("/topic/interview", message);
            
            // 3. Trigger mock AI response for interview room after 2.5s
            scheduler.schedule(() -> {
                Message reply = Message.builder()
                        .sender("Sarah Miller")
                        .recipient(dto.getSender())
                        .avatar("https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80")
                        .content("Thanks for that. Let's make sure the time complexity is optimized to O(log(m+n)). Can you explain the partition mechanism?")
                        .timestamp(LocalDateTime.now())
                        .isInterviewMessage(true)
                        .build();
                messageRepository.save(reply);
                messagingTemplate.convertAndSend("/topic/interview", reply);
            }, 2500, TimeUnit.MILLISECONDS);

        } else {
            String contactName = dto.getRecipient();
            messagingTemplate.convertAndSend("/topic/chat/" + contactName, message);
            messagingTemplate.convertAndSend("/topic/chat/" + dto.getSender(), message);

            // 3. Trigger mock AI response for general chat after 3.0s
            scheduler.schedule(() -> {
                String responseAvatar = contactName.contains("AI") 
                        ? "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=80" 
                        : contactName.contains("Sarah") 
                            ? "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80" 
                            : "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80";

                Message reply = Message.builder()
                        .sender(contactName)
                        .recipient(dto.getSender())
                        .avatar(responseAvatar)
                        .content("Awesome. Understood! Let's touch base on this during the next review loop.")
                        .timestamp(LocalDateTime.now())
                        .isInterviewMessage(false)
                        .build();
                messageRepository.save(reply);
                messagingTemplate.convertAndSend("/topic/chat/" + contactName, reply);
                messagingTemplate.convertAndSend("/topic/chat/" + dto.getSender(), reply);
            }, 3000, TimeUnit.MILLISECONDS);
        }
    }

    @MessageMapping("/whiteboard.draw")
    public void receiveDraw(WhiteboardDto dto) {
        // Broadcast drawing coordinates to other connected interviewers/candidates
        messagingTemplate.convertAndSend("/topic/whiteboard", dto);
    }
}
