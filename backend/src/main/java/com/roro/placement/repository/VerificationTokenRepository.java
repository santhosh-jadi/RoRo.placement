package com.roro.placement.repository;

import com.roro.placement.model.TokenType;
import com.roro.placement.model.User;
import com.roro.placement.model.VerificationToken;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;
import java.util.UUID;

public interface VerificationTokenRepository extends JpaRepository<VerificationToken, UUID> {
    Optional<VerificationToken> findByTokenAndTokenType(String token, TokenType tokenType);
    void deleteByUserAndTokenType(User user, TokenType tokenType);
}
