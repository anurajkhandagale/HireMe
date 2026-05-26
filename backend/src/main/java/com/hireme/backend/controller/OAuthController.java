package com.hireme.backend.controller;

import com.hireme.backend.entity.User;
import com.hireme.backend.repository.UserRepository;
import com.hireme.backend.security.JwtTokenProvider;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;
import java.util.*;

@Controller
@RequestMapping("/api/auth/oauth2")
public class OAuthController {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private JwtTokenProvider jwtUtils;

    @Autowired
    private PasswordEncoder encoder;

    @GetMapping("/login")
    @ResponseBody
    public String serveMockOAuthPage(@RequestParam String provider, @RequestParam String redirect_uri) {
        // Return a beautiful cyberpunk styled consent screen in the browser
        return """
            <html>
            <head>
              <title>Authorize %s Account</title>
              <style>
                body { background: #07070a; color: #f3f4f6; font-family: 'Outfit', sans-serif; display: flex; align-items: center; justify-content: center; height: 100vh; margin: 0; }
                .card { background: rgba(13, 13, 18, 0.9); border: 1px solid rgba(139, 92, 246, 0.2); padding: 40px; border-radius: 16px; width: 350px; text-align: center; box-shadow: 0 0 20px rgba(139, 92, 246, 0.15); }
                h2 { color: #fff; margin-bottom: 20px; font-weight: 700; text-shadow: 0 0 8px rgba(139, 92, 246, 0.3); }
                p { color: #9ca3af; font-size: 0.9rem; margin-bottom: 24px; line-height: 1.5; }
                input { background: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.07); padding: 12px; width: 100%; border-radius: 8px; color: #fff; margin-bottom: 16px; box-sizing: border-box; outline: none; }
                input:focus { border-color: #3b82f6; box-shadow: 0 0 10px rgba(59, 130, 246, 0.3); }
                button { background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%); color: #fff; border: none; padding: 14px; width: 100%; border-radius: 8px; font-weight: bold; cursor: pointer; transition: all 0.2s; box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3); }
                button:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(139, 92, 246, 0.5); }
              </style>
            </head>
            <body>
              <div class="card">
                <h2>Sign in with %s</h2>
                <p>HireMe is requesting authorization to read your verified user profile and email address.</p>
                <form action="/api/auth/oauth2/callback" method="POST">
                  <input type="hidden" name="provider" value="%s" />
                  <input type="hidden" name="redirect_uri" value="%s" />
                  <input type="text" name="name" placeholder="Full Name" value="Alex Chen" required />
                  <input type="email" name="email" placeholder="Email Address" value="alex.chen@elite.com" required />
                  <button type="submit">Authorize Account</button>
                </form>
              </div>
            </body>
            </html>
            """.formatted(provider, provider, provider, redirect_uri);
    }

    @PostMapping("/callback")
    public String handleMockOAuthCallback(
            @RequestParam String provider,
            @RequestParam String redirect_uri,
            @RequestParam String name,
            @RequestParam String email) {
        
        // Find or create profile
        User user = userRepository.findByEmail(email)
                .orElse(User.builder()
                        .email(email)
                        .fullName(name)
                        .password(encoder.encode(UUID.randomUUID().toString())) // secure random pwd
                        .role("candidate")
                        .avatarUrl(provider.equalsIgnoreCase("github") 
                                ? "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150" 
                                : "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150")
                        .rankName("Grandmaster I")
                        .xp(4280)
                        .accuracy(94.2)
                        .streak(5)
                        .skills(new ArrayList<>(Arrays.asList("Angular", "TypeScript", "Reactive Programming", "System Design", "Algorithms")))
                        .build());
                        
        userRepository.save(user);
        
        // Generate valid JWT token
        Authentication authentication = new UsernamePasswordAuthenticationToken(
                new org.springframework.security.core.userdetails.User(
                        user.getEmail(), "", Collections.emptyList()
                ), null, Collections.emptyList()
        );
        String jwt = jwtUtils.generateToken(authentication);
        
        // Redirect browser back to Angular with the token in query parameter
        return "redirect:" + redirect_uri + "?token=" + jwt;
    }
}
