package com.tripnest.backend.config;
import org.springframework.context.annotation.*; import org.springframework.security.config.annotation.web.builders.HttpSecurity; import org.springframework.security.config.http.SessionCreationPolicy; import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationConverter; import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
@Configuration public class SecurityConfig {
 private final OAuth2SuccessHandler oauthSuccess;
 public SecurityConfig(OAuth2SuccessHandler oauthSuccess){this.oauthSuccess=oauthSuccess;}
 @Bean SecurityFilterChain securityFilterChain(HttpSecurity http)throws Exception{
  JwtAuthenticationConverter converter=new JwtAuthenticationConverter();
  converter.setJwtGrantedAuthoritiesConverter(jwt -> {
    Object raw=jwt.getClaims().get("roles");
    if(raw instanceof java.util.Collection<?> c) return c.stream().map(Object::toString).<GrantedAuthority>map(r -> new SimpleGrantedAuthority("ROLE_" + r)).toList();
    return java.util.List.of();
  });
  http.csrf(c->c.disable()).cors(c->{}).sessionManagement(s->s.sessionCreationPolicy(SessionCreationPolicy.IF_REQUIRED))
   .authorizeHttpRequests(a->a.requestMatchers("/api/auth/**","/oauth2/**","/login/**","/error").permitAll()
                    .requestMatchers("/api/admin/**").hasRole("ADMIN")
                    .anyRequest().authenticated())
   .oauth2Login(o->o.successHandler(oauthSuccess))
   .oauth2ResourceServer(o->o.jwt(j->j.jwtAuthenticationConverter(converter)));
  return http.build();
 }
}
