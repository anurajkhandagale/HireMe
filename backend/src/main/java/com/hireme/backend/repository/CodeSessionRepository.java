package com.hireme.backend.repository;

import com.hireme.backend.entity.CodeSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface CodeSessionRepository extends JpaRepository<CodeSession, Long> {
    Optional<CodeSession> findByUserEmailAndSessionType(String userEmail, String sessionType);
}
