package com.carrental.controller;

import com.carrental.model.Staff;
import com.carrental.repository.StaffRepository;
import com.carrental.service.AuditLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/staff")
@CrossOrigin(origins = "*")
public class StaffController {

    @Autowired
    private StaffRepository staffRepository;

    @Autowired
    private AuditLogService auditLogService;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<Staff> getAllStaff() {
        return staffRepository.findAll();
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Staff createStaff(@RequestBody Staff staff) {
        Staff saved = staffRepository.save(staff);
        auditLogService.log("tbStaffs", saved.getStID(), "INSERT", null, saved.toString(),
                SecurityContextHolder.getContext().getAuthentication().getName());
        return saved;
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Staff> updateStaff(@PathVariable Integer id, @RequestBody Staff staffDetails) {
        Staff staff = staffRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Staff not found with id: " + id));

        String oldData = staff.toString();
        staff.setFullName(staffDetails.getFullName());
        staff.setGen(staffDetails.getGen());
        staff.setDob(staffDetails.getDob());
        staff.setPosition(staffDetails.getPosition());
        staff.setSalary(staffDetails.getSalary());
        staff.setStopWork(staffDetails.getStopWork());
        staff.setImageUrl(staffDetails.getImageUrl());

        Staff updated = staffRepository.save(staff);
        auditLogService.log("tbStaffs", updated.getStID(), "UPDATE", oldData, updated.toString(),
                SecurityContextHolder.getContext().getAuthentication().getName());
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteStaff(@PathVariable Integer id) {
        Staff staff = staffRepository.findById(id).orElse(null);
        if (staff != null) {
            String oldData = staff.toString();
            staffRepository.deleteById(id);
            auditLogService.log("tbStaffs", id, "DELETE", oldData, null,
                    SecurityContextHolder.getContext().getAuthentication().getName());
        }
        return ResponseEntity.ok().build();
    }
}
