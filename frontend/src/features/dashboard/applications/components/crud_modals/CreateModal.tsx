import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { toast } from "react-toastify";
import type { ApiErrorResponse } from "../../../../../shared/models/ApiErrorResponse";
import { activityQueryKeys } from "../../../index/hooks/useRecentActivities";
import jobApplicationService from "../../api/jobApplicationService";
import { DEFAULT_APPLICATION_TYPE } from "../../models/ApplicationType";
import type { CreateJobApplicationDto } from "../../models/CreateJobApplicationDto";
import { Status } from "../../models/Status";
import { ApplicationFormModal } from "./ApplicationFormModal";


interface CreateModalProps {
    isOpen: boolean;
    onClose: () => void;
}

const NEW_APPLICATION_VALUES = {
    name: "",
    city: "",
    status: Status.PENDING,
    applicationType: DEFAULT_APPLICATION_TYPE,
    note: "",
};

export function CreateModal({ isOpen, onClose }: CreateModalProps) {

    const queryClient = useQueryClient();

    const { mutate: createJobApplication, isPending } = useMutation<void, AxiosError<ApiErrorResponse>, CreateJobApplicationDto>({
        mutationFn: (dto: CreateJobApplicationDto) => jobApplicationService.createJobApplication(dto),
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["applications"],
            });
            // The backend logs an activity for every create, update and delete.
            queryClient.invalidateQueries({ queryKey: activityQueryKeys.all });
            queryClient.invalidateQueries({ queryKey: ["analytics"] });

            onClose();
            toast.success("Application added.");
        },
        onError: (error) => {
            toast.error(error.response?.data?.message ?? "Failed to add the application. Please try again.");
        },
    });

    if (!isOpen) {
        return null;
    }

    return (
        <ApplicationFormModal
            title="Add application"
            submitLabel="Add application"
            defaultValues={NEW_APPLICATION_VALUES}
            isPending={isPending}
            onSubmit={(values) => createJobApplication(values)}
            onClose={onClose}
        />
    );
}
