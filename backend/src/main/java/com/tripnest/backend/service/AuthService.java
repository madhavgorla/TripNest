package com.tripnest.backend.service;

import com.tripnest.backend.dto.*;
import com.tripnest.backend.entity.*;
import com.tripnest.backend.repository.*;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service @Transactional
public class AuthService {
    private final UserRepository users; private final RoleRepository roles; private final UserRoleRepository userRoles;
    private final PasswordEncoder encoder; private final JwtService jwt;
    public AuthService(UserRepository users,RoleRepository roles,UserRoleRepository userRoles,PasswordEncoder encoder,JwtService jwt){this.users=users;this.roles=roles;this.userRoles=userRoles;this.encoder=encoder;this.jwt=jwt;}
    public AuthResponse register(RegistrationRequest r){
        String email=r.email().trim().toLowerCase();
        if(users.existsByEmail(email)) throw new IllegalArgumentException("Email already registered");
        User u=users.save(User.builder().name(r.name().trim()).email(email).password(encoder.encode(r.password())).enabled(true).membershipTier("FREE").build());
        Role role=roles.findByName("TRAVELER").orElseGet(()->roles.save(Role.builder().name("TRAVELER").build()));
        userRoles.save(UserRole.builder().user(u).role(role).build());
        return response(u,"Registration successful");
    }
    public AuthResponse login(LoginRequest r){
        User u=users.findByEmail(r.email().trim().toLowerCase()).orElseThrow(()->new IllegalArgumentException("Invalid email or password"));
        if(!encoder.matches(r.password(),u.getPassword())) throw new IllegalArgumentException("Invalid email or password");
        return response(u,"Login successful");
    }
    public AuthResponse oauthLogin(String name,String email){
        String normalized=email.trim().toLowerCase(); User u=users.findByEmail(normalized).orElseGet(()->users.save(User.builder().name(name==null||name.isBlank()?normalized:name).email(normalized).password(encoder.encode(java.util.UUID.randomUUID().toString())).enabled(true).emailVerified(true).membershipTier("FREE").build()));
        if(userRoles.findByUserId(u.getId()).isEmpty()) { Role role=roles.findByName("TRAVELER").orElseGet(()->roles.save(Role.builder().name("TRAVELER").build())); userRoles.save(UserRole.builder().user(u).role(role).build()); }
        return response(u,"Google login successful");
    }
    private AuthResponse response(User u,String msg){return new AuthResponse(true,msg,jwt.generateToken(u),new UserDto(u.getId(),u.getName(),u.getEmail(),userRoles.findByUserId(u.getId()).stream().map(x->x.getRole().getName()).toList()));}
}
