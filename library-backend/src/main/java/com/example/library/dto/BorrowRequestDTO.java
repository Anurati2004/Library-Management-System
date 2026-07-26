package com.example.library.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * Request body used when a member borrows a book.
 * dueDays lets the frontend optionally choose a loan period (defaults to 14).
 */
@Data
public class BorrowRequestDTO {

    @NotNull(message = "Book id is required")
    private Long bookId;

    @NotNull(message = "Member id is required")
    private Long memberId;

    private Integer dueDays = 14;
}
