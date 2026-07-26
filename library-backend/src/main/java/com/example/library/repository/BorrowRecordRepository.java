package com.example.library.repository;

import com.example.library.entity.BorrowRecord;
import com.example.library.entity.BorrowStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface BorrowRecordRepository extends JpaRepository<BorrowRecord, Long> {

    List<BorrowRecord> findByMemberId(Long memberId);

    List<BorrowRecord> findByBookId(Long bookId);

    List<BorrowRecord> findByStatus(BorrowStatus status);

    @Query("""
           SELECT br
           FROM BorrowRecord br
           JOIN FETCH br.book
           JOIN FETCH br.member
           """)
    List<BorrowRecord> findAllWithBookAndMember();

    @Query("""
           SELECT br
           FROM BorrowRecord br
           JOIN FETCH br.book
           JOIN FETCH br.member
           WHERE br.status = :status
           """)
    List<BorrowRecord> findByStatusWithBookAndMember(BorrowStatus status);

    @Query("""
           SELECT br
           FROM BorrowRecord br
           JOIN FETCH br.book
           JOIN FETCH br.member
           WHERE br.member.id = :memberId
           """)
    List<BorrowRecord> findByMemberIdWithBookAndMember(Long memberId);
}