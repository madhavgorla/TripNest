package com.tripnest.backend.controller;
import com.tripnest.backend.dto.TripRequest; import com.tripnest.backend.entity.*; import com.tripnest.backend.repository.*; import org.springframework.security.core.Authentication; import org.springframework.web.bind.annotation.*; import java.util.List;
@RestController @RequestMapping("/api/trips") public class TripController {
 private final TripRepository trips; private final UserRepository users;
 public TripController(TripRepository trips,UserRepository users){this.trips=trips;this.users=users;}
 private User me(Authentication a){return users.findByEmail(a.getName()).orElseThrow(()->new IllegalArgumentException("User not found"));}
 @GetMapping public List<Trip> all(Authentication a){return trips.findByUserId(me(a).getId());}
 @GetMapping("/{id}") public Trip one(Authentication a,@PathVariable Long id){Trip t=trips.findById(id).orElseThrow(()->new IllegalArgumentException("Trip not found")); if(!t.getUser().getId().equals(me(a).getId())) throw new IllegalArgumentException("Trip not found"); return t;}
 @PostMapping public Trip create(Authentication a,@RequestBody TripRequest r){User u=me(a); return trips.save(Trip.builder().user(u).title(r.title()).description(r.description()).status(r.status()==null?"PLANNING":r.status()).startDate(r.startDate()).endDate(r.endDate()).budget(r.budget()).build());}
}
