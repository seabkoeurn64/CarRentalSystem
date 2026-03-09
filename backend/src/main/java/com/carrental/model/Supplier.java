package com.carrental.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "tbSuppliers")
@Data
public class Supplier {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer supID;

    @Column(nullable = false, unique = true, length = 100)
    private String supplier;

    @Column(nullable = false, length = 150)
    private String supAdd;

    @Column(unique = true, length = 20)
    private String supCon;
}
