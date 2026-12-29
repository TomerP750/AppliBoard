import { useState } from "react";
import { Button } from "../../../../shared/ui/Button";
import { DeleteUserModal } from "./DeleteUserModal";
import { SettingsSection } from "./SettingsSection";

export function DeleteAccount() {

    const [modalOpen, setModalOpen] = useState<boolean>(false);

    return (
        <SettingsSection
            title="Delete account"
            description="Permanently delete your account and all related data."
        >
            <Button variant="danger" onClick={() => setModalOpen(true)} className="min-h-11 min-w-36 rounded-none!">
                Delete account
            </Button>
            <DeleteUserModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
        </SettingsSection>
    )

}
