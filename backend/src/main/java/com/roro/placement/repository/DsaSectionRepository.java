package com.roro.placement.repository;

import com.roro.placement.model.DsaSection;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DsaSectionRepository extends JpaRepository<DsaSection, String> {
    List<DsaSection> findAllByOrderByDisplayOrderAsc();
}
