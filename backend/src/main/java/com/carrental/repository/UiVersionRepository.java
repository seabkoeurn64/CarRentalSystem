package com.carrental.repository;

import com.carrental.model.UiVersion;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface UiVersionRepository extends JpaRepository<UiVersion, Long> {
    Optional<UiVersion> findByStatus(String status);
}
