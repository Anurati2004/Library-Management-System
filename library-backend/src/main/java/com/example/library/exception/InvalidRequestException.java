package com.example.library.exception;

/**
 * Thrown for general invalid-request situations that aren't covered by
 * a more specific exception (e.g. trying to return a book that was
 * already returned, or a duplicate ISBN/email).
 * Mapped to HTTP 400 by the GlobalExceptionHandler.
 */
public class InvalidRequestException extends RuntimeException {
    public InvalidRequestException(String message) {
        super(message);
    }
}
