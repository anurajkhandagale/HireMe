package com.hireme.backend.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class MessageDto {
    private String sender;
    private String avatar;
    private String content;
    private boolean isInterviewMessage;
    private String recipient;
}
