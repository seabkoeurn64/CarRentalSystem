package com.carrental.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "cars")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class Car {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String brand;
    private String model;
    private String category; // e.g. Sedan, SUV, Sports, Luxury
    private double pricePerDay;
    private boolean available = true;

    private String imageUrl; // Luxury photo
    private double rating = 4.8; // 4.8/5
    @Column(length = 1000)
    private String description; // Premium description
}
