package com.vijay.busybrains.controller;

import com.vijay.busybrains.model.Order;
import com.vijay.busybrains.repository.OrderRepository;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/orders")
@CrossOrigin(origins = "*")
public class OrderController {

    private final OrderRepository repo;

    public OrderController(OrderRepository repo) {
        this.repo = repo;
    }

    @PostMapping
    public Order placeOrder(@RequestBody Order order) {
        return repo.save(order);
    }

    @GetMapping("/{username}")
    public List<Order> getOrders(@PathVariable String username) {
        return repo.findByUsername(username);
    }
}