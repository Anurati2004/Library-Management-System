package com.example.library.controller;

import com.example.library.dto.BorrowRecordResponseDTO;
import com.example.library.dto.BorrowRequestDTO;
import com.example.library.dto.ReturnRequestDTO;
import com.example.library.service.BorrowService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

/**
 * REST endpoints for borrowing/returning books and viewing borrow history.
 * Base path: /api/borrow
 */
@RestController
@RequestMapping("/api/borrow")
@RequiredArgsConstructor
public class BorrowController {

    private final BorrowService borrowService;

    @PostMapping
    public ResponseEntity<BorrowRecordResponseDTO> borrowBook(@Valid @RequestBody BorrowRequestDTO request) {
        return ResponseEntity.ok(borrowService.borrowBook(request));
    }

    @PostMapping("/return")
    public ResponseEntity<BorrowRecordResponseDTO> returnBook(@Valid @RequestBody ReturnRequestDTO request) {
        return ResponseEntity.ok(borrowService.returnBook(request));
    }

    @GetMapping("/history")
    public ResponseEntity<List<BorrowRecordResponseDTO>> getAllHistory() {
        return ResponseEntity.ok(borrowService.getAllBorrowRecords());
    }

    @GetMapping("/active")
    public ResponseEntity<List<BorrowRecordResponseDTO>> getCurrentlyBorrowed() {
        return ResponseEntity.ok(borrowService.getCurrentlyBorrowed());
    }

    @GetMapping("/member/{memberId}")
    public ResponseEntity<List<BorrowRecordResponseDTO>> getRecordsForMember(@PathVariable Long memberId) {
        return ResponseEntity.ok(borrowService.getRecordsForMember(memberId));
    }
}
