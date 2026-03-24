package com.vijay.busybrains;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import com.vijay.busybrains.model.Product;
import com.vijay.busybrains.repository.ProductRepository;

@SpringBootApplication
public class BusybrainsApplication {

	public static void main(String[] args) {
		SpringApplication.run(BusybrainsApplication.class, args);
	}

	// 🔥 AUTO LOAD PRODUCTS
	@Bean
	CommandLineRunner loadData(ProductRepository repo) {
		return args -> {

			// ✅ Prevent duplicate loading
			if (repo.count() == 0) {

				String[] names = {
						"Laptop", "Mobile", "Headphones", "Keyboard", "Mouse",
						"Monitor", "Speaker", "Tablet", "Camera", "Smartwatch"
				};

				for (int i = 1; i <= 120; i++) {

					Product p = new Product();

					p.setName(names[i % names.length] + " " + i);
					p.setPrice(1000 + (i * 15));
					p.setImageUrl("https://picsum.photos/200?random=" + i);

					repo.save(p);
				}

				System.out.println("🔥 120 Products Loaded Successfully!");
			}
		};
	}
}