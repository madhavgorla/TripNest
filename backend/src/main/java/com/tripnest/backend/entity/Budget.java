package com.tripnest.backend.entity;

import jakarta.persistence.*;
import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.*;

@Entity @Table(name="budgets") @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Budget {
    @Id @GeneratedValue(strategy=GenerationType.IDENTITY) private Long id;
    @JsonIgnore @OneToOne(fetch=FetchType.LAZY, optional=false) @JoinColumn(name="trip_id", unique=true) private Trip trip;
    @Column(nullable=false) private Double amount;
}
