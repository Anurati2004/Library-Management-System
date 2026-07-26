package com.example.library.entity;

/**
 * Represents the lifecycle state of a BorrowRecord.
 * BORROWED -> book is currently with the member.
 * RETURNED -> book has been given back.
 * OVERDUE  -> still borrowed and past its due date (calculated, not always persisted).
 */
public enum BorrowStatus {
    BORROWED,
    RETURNED,
    OVERDUE
}
