package com.backend.appliboard;

import com.backend.appliboard.features.notification.Notification;
import com.backend.appliboard.features.notification.NotificationMapper;
import com.backend.appliboard.features.notification.NotificationRepository;
import com.backend.appliboard.features.notification.NotificationService;
import com.backend.appliboard.features.notification.NotificationType;
import com.backend.appliboard.features.user.UserService;
import com.backend.appliboard.shared.exceptions.NotFoundException;
import com.backend.appliboard.support.TestFixtures;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.junit.jupiter.params.ParameterizedTest;
import org.junit.jupiter.params.provider.ValueSource;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.Optional;
import java.util.UUID;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
public class NotificationServiceTest {

    private static final UUID USER_ID = UUID.fromString("11111111-1111-1111-1111-111111111111");
    private static final UUID OTHER_USER_ID = UUID.fromString("22222222-2222-2222-2222-222222222222");
    private static final UUID NOTIFICATION_ID = UUID.fromString("44444444-4444-4444-4444-444444444444");

    @Mock
    private NotificationRepository notificationRepository;

    @Mock
    private UserService userService;

    @Mock
    private NotificationMapper notificationMapper;

    @InjectMocks
    private NotificationService notificationService;

    private Notification notification;

    @BeforeEach
    public void setUp() {
        notification = Notification.builder()
                .id(NOTIFICATION_ID)
                .message("14 days passed since you last updated this job application")
                .notificationType(NotificationType.STALE_APPLICATION)
                .isRead(false)
                .user(TestFixtures.user(USER_ID))
                .build();
    }

    @ParameterizedTest(name = "initially read: {0}")
    @ValueSource(booleans = {false, true})
    public void toggleIsRead_ShouldFlipAndReturnNewState_WhenUserOwnsIt(boolean initiallyRead) throws NotFoundException {
        notification.setIsRead(initiallyRead);
        when(notificationRepository.findByIdAndUserId(NOTIFICATION_ID, USER_ID)).thenReturn(Optional.of(notification));

        boolean result = notificationService.toggleIsRead(USER_ID, NOTIFICATION_ID);

        assertEquals(!initiallyRead, result);
        assertEquals(!initiallyRead, notification.getIsRead());
        verify(notificationRepository).save(notification);
    }

    @Test
    public void toggleIsRead_ShouldThrowNotFoundException_WhenUserDoesNotOwnIt() {
        when(notificationRepository.findByIdAndUserId(NOTIFICATION_ID, OTHER_USER_ID)).thenReturn(Optional.empty());

        NotFoundException exception = assertThrows(NotFoundException.class,
                () -> notificationService.toggleIsRead(OTHER_USER_ID, NOTIFICATION_ID));

        assertEquals("Notification not found", exception.getMessage());
        verify(notificationRepository, never()).save(any());
    }
}
