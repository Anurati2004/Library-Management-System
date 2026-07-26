package com.example.library.exception;

/**
 * Thrown when a member tries to borrow a book that has zero available copies.
 * Mapped to HTTP 409 (Conflict) by the GlobalExceptionHandler.
 */
public class BookNotAvailableException extends RuntimeException {
    public BookNotAvailableException(String message) {
        super(message);
    }
}
