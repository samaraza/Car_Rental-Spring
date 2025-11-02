package com.example.Car_Renta_Spring.utils;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Component;

import java.security.Key;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.function.Function;
import java.util.stream.Collectors;


@Component

public class JWTUtil {
    private static final String SECRET_KEY = "qaVJ7Ozd0TlWzQG3LdHt8V+7HxXhH3rFT25oReeafUI=";
    private static final long TOKEN_EXPIRATION = 1000 * 60 * 60 * 24; // 24 ساعة
    private static final long REFRESH_TOKEN_EXPIRATION = 1000 * 60 * 60 * 24 * 7; // 7 أيام

    public String extractUserName(String token){

        return extractClaims(token,Claims::getSubject);
    }

    public String generateToken(UserDetails userDetails){

        Map<String, Object> claims = new HashMap<>();

        List<String> roles = userDetails.getAuthorities().stream()
                .map(auth -> auth.getAuthority())
                .collect(Collectors.toList());

        claims.put("roles", roles); // استخدام "roles" بدلاً من "role"

        return generateToken(claims, userDetails);

    }

    public boolean isTokenValid(String token, UserDetails userDetails){
        final String userName = extractUserName(token);
        return (userName.equals(userDetails.getUsername())) && !isTokenExpired(token);
    }

    private <T> T extractClaims(String token, Function<Claims, T> claimsResolvers){
        final Claims claims=extractAllClaims(token);
        return claimsResolvers.apply(claims);
    }

    private String generateToken(Map<String, Object> extraClaims, UserDetails userdetails){
        return Jwts.builder()
                .setClaims(extraClaims)
                .setSubject(userdetails.getUsername())
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + TOKEN_EXPIRATION))
                .signWith(getSigninKey(), SignatureAlgorithm.HS256).compact();

    }

    private String generateRefreshToken(Map<String, Object> extraClaims, UserDetails userdetails){
        return Jwts.builder()
                .setClaims(extraClaims).setSubject(userdetails.getUsername())
                .setIssuedAt(new Date(System.currentTimeMillis()))
                .setExpiration(new Date(System.currentTimeMillis() + REFRESH_TOKEN_EXPIRATION))
                .signWith(getSigninKey(), SignatureAlgorithm.HS256).compact();
    }

    private boolean isTokenExpired(String token){

        return extractExpiration(token).before(new Date());
    }

    private Date extractExpiration(String token){

        return extractClaims(token, Claims::getExpiration);
    }

    public Claims extractAllClaims(String token){
        return Jwts.parserBuilder()
                .setSigningKey(getSigninKey())
                .build()
                .parseClaimsJws(token)
                .getBody();
    }

    private Key getSigninKey(){
        byte[] keyBytes = Decoders.BASE64.decode("qaVJ7Ozd0TlWzQG3LdHt8V+7HxXhH3rFT25oReeafUI=");
        return Keys.hmacShaKeyFor(keyBytes);
    }



}
