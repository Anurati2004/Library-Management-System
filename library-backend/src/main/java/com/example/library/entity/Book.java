package com.example.library.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.ArrayList;
import java.util.List;

/**
 * Book entity - represents a single book title held by the library.
 * "totalCopies" is the number the library owns; "availableCopies" is how
 * many are currently free to be borrowed.
 */
@Entity
@Table(name = "books")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Book {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private String author;

    @Column(nullable = false, unique = true)
    private String isbn;

    private String category;

    private Integer publicationYear;

    @Column(nullable = false)
    private Integer totalCopies;

    @Column(nullable = false)
    private Integer availableCopies;

    // One book can appear in many borrow records over time.
    // JsonIgnore prevents infinite recursion when serializing to JSON.
    @OneToMany(mappedBy = "book", cascade = CascadeType.ALL, orphanRemoval = false)
    @JsonIgnore
    private List<BorrowRecord> borrowRecords = new ArrayList<>();
}
