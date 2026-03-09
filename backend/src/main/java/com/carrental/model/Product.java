package com.carrental.model;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;

@Entity
@Table(name = "tbProducts")
@Data
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer proCode;

    @Column(nullable = false, length = 100)
    private String proName;

    @Column(nullable = false)
    private Short qty = 0;

    @Column(nullable = false)
    private BigDecimal upis; // Unit price in stock

    @Column(nullable = false)
    private BigDecimal sup; // Daily rental rate
}
