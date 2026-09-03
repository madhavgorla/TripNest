package com.tripnest.backend.config;
import com.tripnest.backend.dto.AuthResponse; import com.tripnest.backend.service.AuthService;
import jakarta.servlet.ServletException; import jakarta.servlet.http.*; import org.springframework.beans.factory.annotation.Value; import org.springframework.security.core.Authentication; import org.springframework.security.oauth2.core.user.OAuth2User; import org.springframework.security.web.authentication.AuthenticationSuccessHandler; import org.springframework.stereotype.Component;
import java.io.IOException;
@Component public class OAuth2SuccessHandler implements AuthenticationSuccessHandler {
 private final AuthService auth; private final String frontend;
 public OAuth2SuccessHandler(AuthService auth,@Value("${app.frontend-url}") String frontend){this.auth=auth;this.frontend=frontend;}
 @Override public void onAuthenticationSuccess(HttpServletRequest req,HttpServletResponse res,Authentication authentication)throws IOException,ServletException{
   OAuth2User user=(OAuth2User)authentication.getPrincipal(); String email=user.getAttribute("email"); String name=user.getAttribute("name");
   AuthResponse r=auth.oauthLogin(name,email); res.sendRedirect(frontend+"/oauth-success?token="+java.net.URLEncoder.encode(r.token(),java.nio.charset.StandardCharsets.UTF_8));
 }
}
