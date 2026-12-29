import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { toast } from "react-toastify";
import type { ApiErrorResponse } from "../../../../../shared/models/ApiErrorResponse";
import { Button } from "../../../../../shared/ui/Button";
import { Modal } from "../../../../../shared/ui/Modal";
import { activityQueryKeys } from "../../../index/hooks/useRecentActivities";
import jobApplicationService from "../../api/jobApplicationService";

interface DeleteModalProps {
    applicationId: string;
    applicationName: string;
    isOpen: boolean;
    onClose: () => void;
}

export function DeleteModal({ applicationId, applicationName, isOpen, onClose }: DeleteModalProps) {

    const queryClient = useQueryClient();

    const { mutate: deleteJobApplication, isPending } = useMutation<void, AxiosError<ApiErrorResponse>, string>({
        mutationFn: (id: string) => jobApplicationService.deleteJobApplication(id),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["applications"],
            });
            queryClient.invalidateQueries({ queryKey: activityQueryKeys.all });
            queryClient.invalidateQueries({ queryKey: ["analytics"] });

            onClose();
            toast.success("Application deleted.");
        },
        onError: (error) => {
            toast.error(error.response?.data?.message ?? "Failed to delete application. Please try again.");
        },
    });

    if (!isOpen) {
        return null;
    }

    return (
        <Modal
            isOpen={isOpen}
            onClose={onClose}
            size="sm"
            title={`Delete ${applicationName}?`}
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
                        onClick={() => deleteJobApplication(applicationId)}
                        loading={isPending}
                        className="min-h-11 rounded-none! bg-rose-600! hover:bg-rose-700! focus:ring-rose-500/40!"
                    >
                        Delete application
                    </Button>
                </>
            }
        >
            <p className="text-sm leading-6 text-zinc-700 dark:text-zinc-300">
                This removes the application and its note for good. You can't undo it.
            </p>
        </Modal>
    );
}
