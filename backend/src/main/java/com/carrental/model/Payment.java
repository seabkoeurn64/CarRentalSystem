package com.carrental.model;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "tbPayments")
@Data
public class Payment {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer payCode;

    @Column(nullable = false)
    private LocalDateTime payDate = LocalDateTime.now();

    @ManyToOne
    @JoinColumn(name = "stID", nullable = false)
    private Staff staff;

    @ManyToOne
    @JoinColumn(name = "orID", nullable = false)
    private Order order;

    @Column(nullable = false)
    private BigDecimal amount;

    @Column(length = 20)
    private String paymentMethod; // CASH, CREDIT_CARD, APP
}
