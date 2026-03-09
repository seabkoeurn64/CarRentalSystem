package com.carrental.controller;

import com.carrental.model.UiVersion;
import com.carrental.repository.UiVersionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;

@RestController
@RequestMapping("/api/ui-versions")
@CrossOrigin(origins = "*")
public class UiVersionController {

    @Autowired
    private UiVersionRepository uiVersionRepository;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<UiVersion> getAllVersions() {
        return uiVersionRepository.findAll();
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public UiVersion createVersion(@RequestBody UiVersion version) {
        version.setChangeDate(LocalDateTime.now());
        version.setStatus("Archived"); // Default to archived until explicitly activated
        return uiVersionRepository.save(version);
    }

    @PutMapping("/{id}/activate")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<UiVersion> activateVersion(@PathVariable Long id) {
        List<UiVersion> all = uiVersionRepository.findAll();
        all.forEach(v -> {
            if (v.getId().equals(id)) {
                v.setStatus("Active");
            } else {
                v.setStatus("Archived");
            }
        });
        uiVersionRepository.saveAll(all);
        return ResponseEntity.ok(uiVersionRepository.findById(id).orElse(null));
    }
}
