package com.backend.appliboard.features.user;

import com.backend.appliboard.features.user.dto.ChangePasswordDto;
import com.backend.appliboard.features.user.dto.UpdateUserDto;
import com.backend.appliboard.features.user.dto.UserDto;
import com.backend.appliboard.infrastructures.security.PrincipalUser;
import com.backend.appliboard.infrastructures.security.RefreshTokenCookie;
import com.backend.appliboard.shared.dto.PageRequests;
import com.backend.appliboard.shared.exceptions.FoundException;
import com.backend.appliboard.shared.exceptions.InvalidInputException;
import com.backend.appliboard.shared.exceptions.NotFoundException;
import com.backend.appliboard.shared.exceptions.UnauthorizedException;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/user")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;
    private final RefreshTokenCookie refreshTokenCookie;

    @GetMapping("/me")
    public UserDto me(@AuthenticationPrincipal PrincipalUser principalUser) throws NotFoundException {
        UUID userId = principalUser.getUserId();
        return userService.me(userId);
    }

    @PreAuthorize("hasRole('ADMIN')")
    @GetMapping("/all")
    public Page<UserDto> allUsers(@RequestParam(name = "page", defaultValue = "0") int page,
                                  @RequestParam(name = "size", defaultValue = "10") int size) {
        Pageable pageable = PageRequests.of(page, size);
        return userService.allUsers(pageable);
    }

    @PutMapping("/update")
    public void updateUser(@AuthenticationPrincipal PrincipalUser principalUser,@Valid @RequestBody UpdateUserDto dto) throws UnauthorizedException, NotFoundException, FoundException {
        UUID userId = principalUser.getUserId();
        userService.updateUser(userId, dto);
    }

    @DeleteMapping("/delete")
    public void deleteUser(@AuthenticationPrincipal PrincipalUser principalUser) throws UnauthorizedException, NotFoundException {
        UUID userId = principalUser.getUserId();
        userService.deleteUser(userId);
    }

    /** Other devices are logged out; this one gets a new refresh token cookie so it stays signed in. */
    @PatchMapping("change-password")
    public ResponseEntity<Void> changePassword(@AuthenticationPrincipal PrincipalUser principalUser,
                                               @Valid @RequestBody ChangePasswordDto dto) throws NotFoundException, InvalidInputException {
        UUID userId = principalUser.getUserId();
        String newRefreshToken = userService.changePassword(userId, dto);
        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, refreshTokenCookie.buildRefreshTokenCookie(newRefreshToken).toString())
                .build();
    }

}