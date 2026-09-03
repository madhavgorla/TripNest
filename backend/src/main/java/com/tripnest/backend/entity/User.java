package com.tripnest.backend.entity;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.*;

@Entity @Table(name="users") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class User {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @Column(nullable=false) private String name;
    @Column(nullable=false, unique=true) private String email;
    @JsonIgnore @Column(nullable=false) private String password;
    @Column(nullable=false) private boolean enabled = true;
    @Column(nullable=false) private boolean emailVerified = false;
    @Column(name="membership_tier", nullable=false) private String membershipTier = "FREE";
    @Column(nullable=false) private int points = 0;
}
