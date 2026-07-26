package com.example.library.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;

/**
 * Response object for a borrow record. It flattens the related Book and
 * Member into a few readable fields instead of exposing the full nested
 * entities (avoids lazy-loading / circular JSON issues and is easier for
 * the frontend table to render directly).
 */
@Data
@NoArgsConstructor
@AllArgsConstructor
public class BorrowRecordResponseDTO {

    private Long id;

    private Long bookId;
    private String bookTitle;

    private Long memberId;
    private String memberName;

    private LocalDate borrowDate;
    private LocalDate dueDate;
    private LocalDate returnDate;
    private Double fineAmount;
    private String status;
}
