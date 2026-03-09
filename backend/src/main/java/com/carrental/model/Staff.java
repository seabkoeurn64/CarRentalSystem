package com.carrental.model;

import jakarta.persistence.*;
import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "tbStaffs")
@Data
public class Staff {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer stID;

    @Column(nullable = false, length = 50)
    private String fullName;

    @Column(nullable = false, length = 1)
    private String gen;

    @Column(nullable = false)
    private LocalDate dob;

    @Column(nullable = false, length = 50)
    private String position;

    @Column(nullable = false)
    private BigDecimal salary;

    @Column
    private Boolean stopWork = false;

    @Column(length = 500)
    private String imageUrl;
}
