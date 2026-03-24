package com.vijay.busybrains.controller;

import com.vijay.busybrains.model.Product;
import com.vijay.busybrains.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/products")
public class ProductController {

    @Autowired
    private ProductRepository repo;

    // ADMIN only
    @PostMapping("/add")
    public String addProduct(@RequestBody Product product,
                             @RequestParam String role) {

        if(!role.equals("ADMIN")) {
            return "Access Denied ❌";
        }

        repo.save(product);
        return "Product Added ✅";
    }

    // Everyone can view
    @GetMapping
    public List<Product> getProducts() {
        return repo.findAll();
    }

    // ADMIN only
    @DeleteMapping("/{id}")
    public String deleteProduct(@PathVariable int id,
                                @RequestParam String role) {

        if(!role.equals("ADMIN")) {
            return "Access Denied ❌";
        }

        repo.deleteById(id);
        return "Product Deleted ✅";
    }
}