package com.example.library.service;

import com.example.library.dto.BorrowRecordResponseDTO;
import com.example.library.dto.BorrowRequestDTO;
import com.example.library.dto.ReturnRequestDTO;
import com.example.library.entity.Book;
import com.example.library.entity.BorrowRecord;
import com.example.library.entity.BorrowStatus;
import com.example.library.entity.Member;
import com.example.library.exception.BookNotAvailableException;
import com.example.library.exception.InvalidRequestException;
import com.example.library.exception.ResourceNotFoundException;
import com.example.library.repository.BookRepository;
import com.example.library.repository.BorrowRecordRepository;
import com.example.library.repository.MemberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Contains all business logic for borrowing and returning books, including
 * copy-count bookkeeping and fine calculation.
 */
@Service
@RequiredArgsConstructor
public class BorrowService {

    // Fine charged per day a book is returned late.
    private static final double FINE_PER_LATE_DAY = 10.0;

    private final BorrowRecordRepository borrowRecordRepository;
    private final BookRepository bookRepository;
    private final MemberRepository memberRepository;

    /**
     * Borrow a book:
     * 1. Check member exists
     * 2. Check book exists
     * 3. Check available copies
     * 4. Reduce available copies
     * 5. Create borrow record
     */
    @Transactional
    public BorrowRecordResponseDTO borrowBook(BorrowRequestDTO request) {
        Member member = memberRepository.findById(request.getMemberId())
                .orElseThrow(() -> new ResourceNotFoundException("Member not found with id: " + request.getMemberId()));

        Book book = bookRepository.findById(request.getBookId())
                .orElseThrow(() -> new ResourceNotFoundException("Book not found with id: " + request.getBookId()));

        if (book.getAvailableCopies() == null || book.getAvailableCopies() <= 0) {
            throw new BookNotAvailableException("No available copies of \"" + book.getTitle() + "\" to borrow right now");
        }

        book.setAvailableCopies(book.getAvailableCopies() - 1);
        bookRepository.save(book);

        int dueDays = (request.getDueDays() != null && request.getDueDays() > 0) ? request.getDueDays() : 14;

        BorrowRecord record = new BorrowRecord();
        record.setBook(book);
        record.setMember(member);
        record.setBorrowDate(LocalDate.now());
        record.setDueDate(LocalDate.now().plusDays(dueDays));
        record.setFineAmount(0.0);
        record.setStatus(BorrowStatus.BORROWED);

        return toDTO(borrowRecordRepository.save(record));
    }

    /**
     * Return a book:
     * 1. Find the borrow record
     * 2. Increase available copies
     * 3. Set return date
     * 4. Calculate fine (late days * 10)
     * 5. Set status to RETURNED
     */
    @Transactional
    public BorrowRecordResponseDTO returnBook(ReturnRequestDTO request) {
        BorrowRecord record = borrowRecordRepository.findById(request.getBorrowRecordId())
                .orElseThrow(() -> new ResourceNotFoundException(
                        "Borrow record not found with id: " + request.getBorrowRecordId()));

        if (record.getStatus() == BorrowStatus.RETURNED) {
            throw new InvalidRequestException("This book has already been returned");
        }

        LocalDate today = LocalDate.now();
        record.setReturnDate(today);
        record.setStatus(BorrowStatus.RETURNED);
        record.setFineAmount(calculateFine(record.getDueDate(), today));

        Book book = record.getBook();
        book.setAvailableCopies(book.getAvailableCopies() + 1);
        bookRepository.save(book);

        return toDTO(borrowRecordRepository.save(record));
    }

    @Transactional(readOnly = true)
    public List<BorrowRecordResponseDTO> getAllBorrowRecords() {
        return borrowRecordRepository
                .findAllWithBookAndMember()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<BorrowRecordResponseDTO> getRecordsForMember(Long memberId) {
        return borrowRecordRepository
                .findByMemberIdWithBookAndMember(memberId)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    @Transactional(readOnly = true)
    public List<BorrowRecordResponseDTO> getCurrentlyBorrowed() {
        return borrowRecordRepository
                .findByStatusWithBookAndMember(BorrowStatus.BORROWED)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    /**
     * Fine = number of late days x 10. Zero if returned on or before the due date.
     */
    private double calculateFine(LocalDate dueDate, LocalDate returnDate) {
        long lateDays = ChronoUnit.DAYS.between(dueDate, returnDate);
        if (lateDays <= 0) {
            return 0.0;
        }
        return lateDays * FINE_PER_LATE_DAY;
    }

    private BorrowRecordResponseDTO toDTO(BorrowRecord record) {
        return new BorrowRecordResponseDTO(
                record.getId(),
                record.getBook().getId(),
                record.getBook().getTitle(),
                record.getMember().getId(),
                record.getMember().getName(),
                record.getBorrowDate(),
                record.getDueDate(),
                record.getReturnDate(),
                record.getFineAmount(),
                record.getStatus().name()
        );
    }
}