package com.example.library.dto;

import jakarta.validation.constraints.NotNull;
import lombok.Data;

/**
 * Request body used when a borrowed book is returned.
 * borrowRecordId identifies which active loan is being closed.
 */
@Data
public class ReturnRequestDTO {

    @NotNull(message = "Borrow record id is required")
    private Long borrowRecordId;
}
