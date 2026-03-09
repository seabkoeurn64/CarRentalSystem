package com.carrental;

import com.carrental.model.Car;
import com.carrental.model.User;
import com.carrental.repository.CarRepository;
import com.carrental.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.password.PasswordEncoder;

@SpringBootApplication
public class CarRentalApplication {

	public static void main(String[] args) {
		SpringApplication.run(CarRentalApplication.class, args);
	}

	@Autowired
	private PasswordEncoder passwordEncoder;

	@Bean
	CommandLineRunner initDatabase(CarRepository carRepository, UserRepository userRepository) {
		return args -> {
			// Init Cars
			if (carRepository.count() == 0) {
				carRepository.save(new Car(1L, "Tesla", "Model S Plaid", "Electric", 129, true,
						"https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&q=80&w=800",
						4.9,
						"The fastest production car in the world. 0-100km/h in 1.99s."));

				carRepository.save(new Car(2L, "BMW", "7 Series i7 M70", "Luxury", 115, true,
						"https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&q=80&w=800",
						4.7,
						"Flagship luxury sedan with crystal headlights and executive lounge."));

				carRepository.save(new Car(3L, "Audi", "A8 L Quattro", "Luxury", 108, true,
						"https://images.unsplash.com/photo-1603584173870-7f3ca914a1fa?auto=format&fit=crop&q=80&w=800",
						4.8,
						"German engineering at its finest. Virtual cockpit & Bang & Olufsen sound."));

				carRepository.save(new Car(4L, "Mercedes-Benz", "S-Class Maybach", "Luxury", 145, true,
						"https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800",
						5.0,
						"The ultimate luxury experience. Massaging seats & ambient lighting."));
			}

			// Init Admin User
			userRepository.findByUsername("admin").ifPresentOrElse(
					admin -> {
						if (!"ROLE_ADMIN".equals(admin.getRole())) {
							admin.setRole("ROLE_ADMIN");
							userRepository.save(admin);
							System.out.println("Admin user role updated to ROLE_ADMIN");
						}
					},
					() -> {
						User admin = new User();
						admin.setUsername("admin");
						admin.setPassword(passwordEncoder.encode("admin123"));
						admin.setRole("ROLE_ADMIN");
						userRepository.save(admin);
						System.out.println("Admin user created: admin / admin123");
					});
		};
	}
}
