package com.example.library.service;

import com.example.library.dto.BookDTO;
import com.example.library.entity.Book;
import com.example.library.exception.InvalidRequestException;
import com.example.library.exception.ResourceNotFoundException;
import com.example.library.repository.BookRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

/**
 * Contains all business logic for managing Books.
 * Controllers call this class; this class talks to the repository.
 */
@Service
@RequiredArgsConstructor
public class BookService {

    private final BookRepository bookRepository;

    public BookDTO addBook(BookDTO dto) {
        if (bookRepository.existsByIsbn(dto.getIsbn())) {
            throw new InvalidRequestException("A book with ISBN " + dto.getIsbn() + " already exists");
        }
        Book book = toEntity(dto);
        // A brand-new book starts with all copies available.
        book.setAvailableCopies(dto.getTotalCopies());
        return toDTO(bookRepository.save(book));
    }

    public List<BookDTO> getAllBooks() {
        return bookRepository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    public BookDTO getBookById(Long id) {
        return toDTO(findBookOrThrow(id));
    }

    public BookDTO updateBook(Long id, BookDTO dto) {
        Book existing = findBookOrThrow(id);

        // If copies changed, keep availableCopies consistent with the change.
        int copiesDelta = dto.getTotalCopies() - existing.getTotalCopies();
        int newAvailable = existing.getAvailableCopies() + copiesDelta;
        if (newAvailable < 0) {
            throw new InvalidRequestException("Cannot reduce total copies below the number currently borrowed");
        }

        existing.setTitle(dto.getTitle());
        existing.setAuthor(dto.getAuthor());
        existing.setIsbn(dto.getIsbn());
        existing.setCategory(dto.getCategory());
        existing.setPublicationYear(dto.getPublicationYear());
        existing.setTotalCopies(dto.getTotalCopies());
        existing.setAvailableCopies(newAvailable);

        return toDTO(bookRepository.save(existing));
    }

    public void deleteBook(Long id) {
        Book book = findBookOrThrow(id);
        bookRepository.delete(book);
    }

    public List<BookDTO> searchBooks(String keyword) {
        if (keyword == null || keyword.isBlank()) {
            return getAllBooks();
        }
        return bookRepository.searchBooks(keyword).stream().map(this::toDTO).collect(Collectors.toList());
    }

    // ---------- helpers ----------

    Book findBookOrThrow(Long id) {
        return bookRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Book not found with id: " + id));
    }

    private Book toEntity(BookDTO dto) {
        Book book = new Book();
        book.setTitle(dto.getTitle());
        book.setAuthor(dto.getAuthor());
        book.setIsbn(dto.getIsbn());
        book.setCategory(dto.getCategory());
        book.setPublicationYear(dto.getPublicationYear());
        book.setTotalCopies(dto.getTotalCopies());
        return book;
    }

    private BookDTO toDTO(Book book) {
        BookDTO dto = new BookDTO();
        dto.setId(book.getId());
        dto.setTitle(book.getTitle());
        dto.setAuthor(book.getAuthor());
        dto.setIsbn(book.getIsbn());
        dto.setCategory(book.getCategory());
        dto.setPublicationYear(book.getPublicationYear());
        dto.setTotalCopies(book.getTotalCopies());
        dto.setAvailableCopies(book.getAvailableCopies());
        return dto;
    }
}
