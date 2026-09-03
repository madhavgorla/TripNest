package com.tripnest.backend.dto;
import java.time.LocalDate;
public record TripRequest(String title,String description,String status,LocalDate startDate,LocalDate endDate,Double budget) {}
