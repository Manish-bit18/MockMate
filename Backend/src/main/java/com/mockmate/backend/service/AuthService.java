package com.mockmate.backend.service;

import com.mockmate.backend.dto.*;
import com.mockmate.backend.entity.User;
import com.mockmate.backend.entity.UserProgress;
import com.mockmate.backend.exception.ResourceNotFoundException;
import com.mockmate.backend.exception.ValidationException;
import com.mockmate.backend.repository.UserRepository;
import com.mockmate.backend.repository.UserProgressRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private static final Logger logger = LoggerFactory.getLogger(AuthService.class);

    private final UserRepository userRepository;
    private final UserProgressRepository userProgressRepository;

    public AuthService(UserRepository userRepository, UserProgressRepository userProgressRepository) {
        this.userRepository = userRepository;
        this.userProgressRepository = userProgressRepository;
    }

    public UserProfileResponse register(RegisterRequest request) {
        logger.info("Registering new user with email: {}", request.getEmail());

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new ValidationException("Email already registered");
        }

        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(request.getPassword());
        user = userRepository.save(user);

        UserProgress progress = new UserProgress();
        progress.setUser(user);
        userProgressRepository.save(progress);

        logger.info("User registered successfully: {}", user.getId());
        return toUserProfileResponse(user);
    }

    public UserProfileResponse login(LoginRequest request) {
        logger.info("Login attempt for email: {}", request.getEmail());

        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("User", "email", request.getEmail()));

        if (!user.getPassword().equals(request.getPassword())) {
            throw new ValidationException("Invalid password");
        }

        logger.info("User logged in successfully: {}", user.getId());
        return toUserProfileResponse(user);
    }

    public UserProfileResponse getProfile(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));
        return toUserProfileResponse(user);
    }

    public UserProfileResponse updateProfile(Long userId, UpdateProfileRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", userId));

        if (request.getName() != null && !request.getName().isEmpty()) {
            user.setName(request.getName());
        }
        if (request.getPassword() != null && !request.getPassword().isEmpty()) {
            user.setPassword(request.getPassword());
        }

        user = userRepository.save(user);
        logger.info("User profile updated: {}", userId);
        return toUserProfileResponse(user);
    }

    private UserProfileResponse toUserProfileResponse(User user) {
        return new UserProfileResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getCreatedAt()
        );
    }
}
