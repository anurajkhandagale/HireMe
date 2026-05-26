package com.hireme.backend.controller;

import com.hireme.backend.entity.CodeSession;
import com.hireme.backend.repository.CodeSessionRepository;
import com.hireme.backend.service.CodeSandboxService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import java.time.LocalDateTime;
import java.util.Map;

@RestController
@RequestMapping("/api/ide")
public class CodeSessionController {

    @Autowired
    private CodeSessionRepository codeSessionRepository;

    @Autowired
    private CodeSandboxService codeSandboxService;

    @GetMapping("/code")
    public ResponseEntity<CodeSession> getCode(Authentication authentication, @RequestParam String type) {
        String email = authentication.getName();
        CodeSession session = codeSessionRepository.findByUserEmailAndSessionType(email, type)
                .orElseGet(() -> {
                    String defaultCode = type.equals("battle") ? 
                        "function findShortestPath(root, target) {\n  const queue = [[root, 0]];\n  const visited = new Set();\n  while (queue.length > 0) {\n    const [node, dist] = queue.shift();\n    if (node.val === target) return dist;\n  }\n}" :
                        "function findMedianSortedArrays(nums1, nums2) {\n  if (nums1.length > nums2.length) {\n    return findMedianSortedArrays(nums2, nums1);\n  }\n}";
                    return CodeSession.builder()
                            .userEmail(email)
                            .sessionType(type)
                            .codeContent(defaultCode)
                            .updatedAt(LocalDateTime.now())
                            .build();
                });
        return ResponseEntity.ok(session);
    }

    @PostMapping("/code")
    public ResponseEntity<CodeSession> saveCode(Authentication authentication, @RequestBody CodeSession codeSessionReq) {
        String email = authentication.getName();
        CodeSession session = codeSessionRepository.findByUserEmailAndSessionType(email, codeSessionReq.getSessionType())
                .orElse(CodeSession.builder()
                        .userEmail(email)
                        .sessionType(codeSessionReq.getSessionType())
                        .build());
        
        session.setCodeContent(codeSessionReq.getCodeContent());
        session.setUpdatedAt(LocalDateTime.now());
        
        codeSessionRepository.save(session);
        return ResponseEntity.ok(session);
    }

    @PostMapping("/run")
    public ResponseEntity<Map<String, Object>> runCode(@RequestBody CodeSession codeSessionReq) {
        // Runs JavaScript code sandbox evaluation and returns pass/fail test cases status
        Map<String, Object> runResults = codeSandboxService.executeCode(
                codeSessionReq.getSessionType(), 
                codeSessionReq.getCodeContent()
        );
        return ResponseEntity.ok(runResults);
    }
}
