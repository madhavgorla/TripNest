package com.tripnest.backend.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity @Table(name="profiles") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Profile {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @OneToOne(fetch=FetchType.LAZY, optional=false) @JoinColumn(name="user_id", unique=true) private User user;
    private String phone;
    private String bio;
    private String travelPreferences;
    private String accountSettings;
}
