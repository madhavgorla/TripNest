package com.tripnest.backend.controller;
import com.tripnest.backend.entity.User; import com.tripnest.backend.repository.UserRepository; import org.springframework.web.bind.annotation.*; import java.util.List;
@RestController @RequestMapping("/api/admin") public class AdminController { private final UserRepository users; public AdminController(UserRepository users){this.users=users;} @GetMapping("/users") public List<User> users(){return users.findAll();} }
