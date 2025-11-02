package com.example.Car_Renta_Spring.services.auth.jwt;

import com.example.Car_Renta_Spring.dto.SignupRequest;
import com.example.Car_Renta_Spring.dto.UserDto;
import com.example.Car_Renta_Spring.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import java.util.Collections;

@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService{

    private final UserRepository userRepository;
    @Override
    public UserDetailsService userDetailsService(){
        return new UserDetailsService() {
            @Override
            public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {


                return userRepository.findFirstByEmail(username)
                        .orElseThrow(()->new UsernameNotFoundException("user not found"));

            }
        };

        }


}
