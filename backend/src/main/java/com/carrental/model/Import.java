package com.carrental.model;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "tbImports")
@Data
public class Import {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer imID;

    @Column(nullable = false)
    private LocalDate impDate = LocalDate.now();

    @ManyToOne
    @JoinColumn(name = "stID", nullable = false)
    private Staff staff;

    @ManyToOne
    @JoinColumn(name = "supID", nullable = false)
    private Supplier supplier;

    @Column(nullable = false)
    private BigDecimal total;

    @OneToMany(mappedBy = "importRecord", cascade = CascadeType.ALL)
    private List<ImportDetail> details;
}
