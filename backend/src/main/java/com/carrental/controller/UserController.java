package com.carrental.controller;

import com.carrental.model.User;
import com.carrental.repository.UserRepository;
import com.carrental.service.AuditLogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private AuditLogService auditLogService;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    @PutMapping("/{id}/role")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<User> updateUserRole(@PathVariable Long id, @RequestBody String newRole) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found with id: " + id));

        String oldRole = user.getRole();
        user.setRole(newRole.replace("\"", "")); // Strip quotes if sent as plain string
        User updated = userRepository.save(user);

        auditLogService.log("users", id.intValue(), "UPDATE_ROLE", oldRole, updated.getRole(),
                SecurityContextHolder.getContext().getAuthentication().getName(), "Medium");

        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<?> deleteUser(@PathVariable Long id) {
        userRepository.deleteById(id);
        auditLogService.log("users", id.intValue(), "DELETE", "User ID: " + id, null,
                SecurityContextHolder.getContext().getAuthentication().getName(), "High");
        return ResponseEntity.ok().build();
    }
}
