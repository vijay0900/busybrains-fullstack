package com.vijay.busybrains.controller;
import com.vijay.busybrains.config.JwtUtil;

import com.vijay.busybrains.model.User;
import com.vijay.busybrains.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;


@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    @Autowired
    private UserRepository repo;

    // SIGNUP
    @PostMapping("/signup")
    public String signup(@RequestBody User user) {
        repo.save(user);
        return "User registered!";
    }

    // LOGIN (simple check)
    @GetMapping("/login")
    public String login(@RequestParam String username,
                        @RequestParam String password) {

        User user = repo.findByUsername(username).orElse(null);

        if (user != null && user.getPassword().equals(password)) {
            return JwtUtil.generateToken(username);   // 🔥 THIS LINE
        } else {
            return "Invalid Credentials";
        }
    }

}