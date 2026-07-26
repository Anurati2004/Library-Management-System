package com.example.library.exception;

/**
 * Thrown when a requested Book, Member, or BorrowRecord does not exist.
 * Mapped to HTTP 404 by the GlobalExceptionHandler.
 */
public class ResourceNotFoundException extends RuntimeException {
    public ResourceNotFoundException(String message) {
        super(message);
    }
}
