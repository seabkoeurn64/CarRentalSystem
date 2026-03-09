package com.carrental.model;

import jakarta.persistence.*;
import lombok.Data;
import java.io.Serializable;
import java.math.BigDecimal;

@Entity
@Table(name = "tbImportDetail")
@Data
public class ImportDetail {
    @EmbeddedId
    private ImportDetailId id;

    @ManyToOne
    @MapsId("imID")
    @JoinColumn(name = "imID")
    private Import importRecord;

    @ManyToOne
    @MapsId("proCode")
    @JoinColumn(name = "proCode")
    private Product product;

    @Column(nullable = false)
    private Short qty;

    @Column(nullable = false)
    private BigDecimal price;

    @Column(nullable = false)
    private BigDecimal amount;

    @Data
    @Embeddable
    public static class ImportDetailId implements Serializable {
        private Integer imID;
        private Integer proCode;
    }
}
