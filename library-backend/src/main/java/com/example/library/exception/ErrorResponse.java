package com.example.library.exception;

import com.fasterxml.jackson.annotation.JsonFormat;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.Map;

/**
 * Consistent JSON shape returned to the frontend whenever something goes wrong.
 * Example:
 * {
 *   "timestamp": "2026-07-24T10:15:30",
 *   "status": 404,
 *   "error": "Not Found",
 *   "message": "Book not found with id: 5",
 *   "path": "/api/books/5"
 * }
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class ErrorResponse {

    @JsonFormat(pattern = "yyyy-MM-dd'T'HH:mm:ss")
    private LocalDateTime timestamp;

    private int status;
    private String error;
    private String message;
    private String path;

    // Used for validation errors: field name -> error message
    private Map<String, String> fieldErrors;
}
