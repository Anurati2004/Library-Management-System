package com.example.library.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

/**
 * Data Transfer Object for a Book.
 * Used both for creating/updating a book (request body) and for returning
 * book data to the frontend (response body) - keeps the API decoupled
 * from the JPA entity.
 */
@Data
public class BookDTO {

    private Long id;

    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Author is required")
    private String author;

    @NotBlank(message = "ISBN is required")
    private String isbn;

    private String category;

    @NotNull(message = "Publication year is required")
    @Min(value = 1000, message = "Publication year looks invalid")
    private Integer publicationYear;

    @NotNull(message = "Total copies is required")
    @Min(value = 1, message = "Total copies must be at least 1")
    private Integer totalCopies;

    // Not required on create - service sets it equal to totalCopies.
    private Integer availableCopies;
}
