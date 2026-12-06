package com.backend.appliboard.features.notification.email;

import com.backend.appliboard.features.user.UserDeletedEvent;
import lombok.RequiredArgsConstructor;
import org.springframework.context.event.EventListener;
import org.springframework.stereotype.Component;

/**
 * Deletes a deleted user's reminder records. {@link EmailReminder} stores the user id without a foreign key,
 * so the database cascade from {@code users} does not reach it.
 * <p>
 * A plain {@link EventListener} runs inside the account-deletion transaction, so the records and the account
 * are deleted together or not at all.
 */
@Component
@RequiredArgsConstructor
public class EmailReminderCleanup {

    private final EmailReminderRepository emailReminderRepository;

    @EventListener
    public void onUserDeleted(UserDeletedEvent event) {
        emailReminderRepository.deleteAllByUserId(event.userId());
    }
}
