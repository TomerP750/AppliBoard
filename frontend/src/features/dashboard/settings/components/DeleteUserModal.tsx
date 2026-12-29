import { useMutation } from "@tanstack/react-query";
import userService from "../api/userService";
import { useNavigate } from "react-router-dom";
import { Modal } from "../../../../shared/ui/Modal";
import { Button } from "../../../../shared/ui/Button";
import { toast } from "react-toastify";
import type { AxiosError } from "axios";
import type { ApiErrorResponse } from "../../../../shared/models/ApiErrorResponse";

interface DeleteUserModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function DeleteUserModal({ isOpen, onClose }: DeleteUserModalProps) {

    const navigate = useNavigate();

    const { mutate: deleteUser, isPending } = useMutation<void, AxiosError<ApiErrorResponse>, void>({
        mutationFn: () => userService.deleteUser(),
        onSuccess: () => {
            navigate("/auth/login");
            onClose();
            toast.success("User deleted successfully.");
        },
        onError: (error) => {
            toast.error(error.response?.data?.message ?? "Failed to delete user. Please try again.");
        },
    });

    const handleAccountDeletion = () => {
        deleteUser();
    };

    if (!isOpen) return null;

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            size="sm"
            title="Delete your account?"
            footer={
                <>
                    <Button
                        variant="secondary"
                        onClick={onClose}
                        disabled={isPending}
                        data-autofocus
                        className="min-h-11 rounded-none!"
                    >
                        Cancel
                    </Button>
                    <Button
                        variant="danger"
                        onClick={handleAccountDeletion}
                        loading={isPending}
                        className="min-h-11 rounded-none!"
                    >
                        Delete account
                    </Button>
                </>
            }
        >
            <p className="text-sm leading-6 text-zinc-700 dark:text-zinc-300">
                This removes your account and all related data for good. You can't undo it.
            </p>
        </Modal>
    );
}