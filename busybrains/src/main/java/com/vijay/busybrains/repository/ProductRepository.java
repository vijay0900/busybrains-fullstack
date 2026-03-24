package com.vijay.busybrains.repository;

import com.vijay.busybrains.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Integer> {
}