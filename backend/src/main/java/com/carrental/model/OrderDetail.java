package com.carrental.model;

import jakarta.persistence.*;
import lombok.Data;
import java.io.Serializable;
import java.math.BigDecimal;

@Entity
@Table(name = "tbOrderDetail")
@Data
public class OrderDetail {
    @EmbeddedId
    private OrderDetailId id;

    @ManyToOne
    @MapsId("orID")
    @JoinColumn(name = "orID")
    private Order order;

    @ManyToOne
    @MapsId("proCode")
    @JoinColumn(name = "proCode")
    private Product product;

    @Column(nullable = false)
    private Short qty; // Rental days

    @Column(nullable = false)
    private BigDecimal price;

    @Column(nullable = false)
    private BigDecimal amount;

    @Data
    @Embeddable
    public static class OrderDetailId implements Serializable {
        private Integer orID;
        private Integer proCode;
    }
}
