package com.example.Car_Renta_Spring.dto;

import com.example.Car_Renta_Spring.enums.UserRole;
import lombok.Data;

@Data
public class AuthenticationResponse {

    private String jwt;

    private UserRole userRole;

    private Long userId;
}
