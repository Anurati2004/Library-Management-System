package com.example.library.service;

import com.example.library.dto.MemberDTO;
import com.example.library.entity.Member;
import com.example.library.exception.InvalidRequestException;
import com.example.library.exception.ResourceNotFoundException;
import com.example.library.repository.MemberRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

/**
 * Contains all business logic for managing library Members.
 */
@Service
@RequiredArgsConstructor
public class MemberService {

    private final MemberRepository memberRepository;

    public MemberDTO addMember(MemberDTO dto) {
        if (memberRepository.existsByEmail(dto.getEmail())) {
            throw new InvalidRequestException("A member with email " + dto.getEmail() + " already exists");
        }
        Member member = toEntity(dto);
        member.setMembershipDate(dto.getMembershipDate() != null ? dto.getMembershipDate() : LocalDate.now());
        return toDTO(memberRepository.save(member));
    }

    public List<MemberDTO> getAllMembers() {
        return memberRepository.findAll().stream().map(this::toDTO).collect(Collectors.toList());
    }

    public MemberDTO getMemberById(Long id) {
        return toDTO(findMemberOrThrow(id));
    }

    public MemberDTO updateMember(Long id, MemberDTO dto) {
        Member existing = findMemberOrThrow(id);
        existing.setName(dto.getName());
        existing.setEmail(dto.getEmail());
        existing.setPhone(dto.getPhone());
        existing.setAddress(dto.getAddress());
        if (dto.getMembershipDate() != null) {
            existing.setMembershipDate(dto.getMembershipDate());
        }
        return toDTO(memberRepository.save(existing));
    }

    public void deleteMember(Long id) {
        Member member = findMemberOrThrow(id);
        memberRepository.delete(member);
    }

    // ---------- helpers ----------

    Member findMemberOrThrow(Long id) {
        return memberRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Member not found with id: " + id));
    }

    private Member toEntity(MemberDTO dto) {
        Member member = new Member();
        member.setName(dto.getName());
        member.setEmail(dto.getEmail());
        member.setPhone(dto.getPhone());
        member.setAddress(dto.getAddress());
        return member;
    }

    private MemberDTO toDTO(Member member) {
        MemberDTO dto = new MemberDTO();
        dto.setId(member.getId());
        dto.setName(member.getName());
        dto.setEmail(member.getEmail());
        dto.setPhone(member.getPhone());
        dto.setAddress(member.getAddress());
        dto.setMembershipDate(member.getMembershipDate());
        return dto;
    }
}
