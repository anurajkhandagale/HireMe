package com.hireme.backend.repository;

import com.hireme.backend.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {
    
    List<Message> findAllByIsInterviewMessageTrueOrderByTimestampAsc();

    @Query("SELECT m FROM Message m WHERE m.isInterviewMessage = false AND " +
           "((m.sender = :userEmail AND m.recipient = :contactName) OR " +
           "(m.sender = :contactName AND m.recipient = :userEmail)) " +
           "ORDER BY m.timestamp ASC")
    List<Message> findChatHistory(String userEmail, String contactName);
}
