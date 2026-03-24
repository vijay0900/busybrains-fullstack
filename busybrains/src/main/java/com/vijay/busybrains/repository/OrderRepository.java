package com.vijay.busybrains.repository;

import com.vijay.busybrains.model.Order;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface OrderRepository extends JpaRepository<Order, Integer> {

    List<Order> findByUsername(String username);
}