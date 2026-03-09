package com.carrental.controller;

import com.carrental.model.Car;
import com.carrental.repository.CarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cars")
@CrossOrigin(origins = "*")
public class CarController {
    @Autowired
    private CarRepository carRepository;

    @GetMapping
    public List<Car> getAllCars() {
        return carRepository.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Car> getCarById(@PathVariable Long id) {
        return ResponseEntity.ok(carRepository.findById(id).orElseThrow());
    }

    @PostMapping("/book/{id}")
    public ResponseEntity<String> bookCar(@PathVariable Long id, @RequestBody Map<String, String> req) {
        Car car = carRepository.findById(id).orElseThrow();
        car.setAvailable(false);
        carRepository.save(car);
        return ResponseEntity.ok("Booking confirmed for " + req.get("rentalDate"));
    }

    @PostMapping
    public ResponseEntity<Car> addCar(@RequestBody Car car) {
        return ResponseEntity.ok(carRepository.save(car));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Car> updateCar(@PathVariable Long id, @RequestBody Car carDetails) {
        Car car = carRepository.findById(id).orElseThrow();
        car.setBrand(carDetails.getBrand());
        car.setModel(carDetails.getModel());
        car.setPricePerDay(carDetails.getPricePerDay());
        car.setImageUrl(carDetails.getImageUrl());
        car.setRating(carDetails.getRating());
        car.setDescription(carDetails.getDescription());
        car.setAvailable(carDetails.isAvailable());
        return ResponseEntity.ok(carRepository.save(car));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCar(@PathVariable Long id) {
        carRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }
}
