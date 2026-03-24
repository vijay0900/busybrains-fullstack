package com.vijay.busybrains.model;

import jakarta.persistence.*;

@Entity
@Table(name = "orders")   // ✅ IMPORTANT
public class Order {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String username;
    private double total;

    public Order() {}

    public int getId() { return id; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public double getTotal() { return total; }
    public void setTotal(double total) { this.total = total; }
}