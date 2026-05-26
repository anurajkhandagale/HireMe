package com.hireme.backend.dto;

import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class WhiteboardDto {
    private double x;
    private double y;
    private double prevX;
    private double prevY;
    private boolean isDrawing;
    private String color;
    private int brushSize;
    private String userEmail;
}
