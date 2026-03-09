package com.carrental.model;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Table(name = "tbCustomers")
@Data
public class Customer {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer cusID;

    @Column(nullable = false, length = 100)
    private String cusName;

    @Column(unique = true, length = 20)
    private String cusContact;
}
