package com.carrental.controller;

import com.carrental.model.Payment;
import com.carrental.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin(origins = "*")
public class PaymentController {

    @Autowired
    private PaymentRepository paymentRepository;

    @Autowired
    private com.carrental.service.AuditLogService auditLogService;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public List<Payment> getAllPayments() {
        return paymentRepository.findAll();
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Payment createPayment(@RequestBody Payment payment) {
        Payment saved = paymentRepository.save(payment);
        auditLogService.log("tbPayments", saved.getPayCode(), "INSERT", null, saved.toString(),
                org.springframework.security.core.context.SecurityContextHolder.getContext().getAuthentication()
                        .getName());
        return saved;
    }
}
