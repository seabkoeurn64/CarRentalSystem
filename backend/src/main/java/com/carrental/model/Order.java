package com.carrental.model;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "tbOrders")
@Data
public class Order {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer orID;

    @Column(nullable = false)
    private LocalDateTime ordDate = LocalDateTime.now();

    @ManyToOne
    @JoinColumn(name = "stID", nullable = false)
    private Staff staff;

    @ManyToOne
    @JoinColumn(name = "cusID", nullable = false)
    private Customer customer;

    @Column(nullable = false)
    private BigDecimal total;

    @OneToMany(mappedBy = "order", cascade = CascadeType.ALL)
    private List<OrderDetail> details;
}
