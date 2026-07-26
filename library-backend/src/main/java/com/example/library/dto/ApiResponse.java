package com.example.library.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

/**
 * Small generic wrapper so simple "message" style responses
 * (e.g. after a delete) look consistent across the API.
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApiResponse {
    private String message;
}
