package com.carrental.service;

import com.carrental.model.Booking;
import com.carrental.model.Car;
import com.carrental.repository.BookingRepository;
import com.carrental.repository.CarRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class BookingService {
    @Autowired
    private BookingRepository bookingRepository;

    @Autowired
    private CarRepository carRepository;

    public Booking createBooking(Booking booking) {
        // Simple logic: mark car as unavailable if booking is confirmed
        if ("CONFIRMED".equals(booking.getStatus())) {
            Car car = booking.getCar();
            car.setAvailable(false);
            carRepository.save(car);
        }
        return bookingRepository.save(booking);
    }

    public List<Booking> getBookingsByUserId(Long userId) {
        return bookingRepository.findByUserId(userId);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public Booking updateBookingStatus(Long id, String status) {
        Booking booking = bookingRepository.findById(id).orElseThrow(() -> new RuntimeException("Booking not found"));
        booking.setStatus(status);

        // If cancelled, make car available again
        if ("CANCELLED".equals(status) || "COMPLETED".equals(status)) {
            Car car = booking.getCar();
            car.setAvailable(true);
            carRepository.save(car);
        }

        return bookingRepository.save(booking);
    }
}
