package com.example.library.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

/**
 * Member entity - represents a library member who can borrow books.
 */
@Entity
@Table(name = "members")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Member {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String email;

    private String phone;

    private String address;

    @Column(nullable = false)
    private LocalDate membershipDate;

    // One member can have many borrow records (their borrowing history).
    @OneToMany(mappedBy = "member", cascade = CascadeType.ALL, orphanRemoval = false)
    @JsonIgnore
    private List<BorrowRecord> borrowRecords = new ArrayList<>();
}
