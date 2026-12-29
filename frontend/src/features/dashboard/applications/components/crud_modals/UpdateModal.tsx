import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { toast } from "react-toastify";
import type { ApiErrorResponse } from "../../../../../shared/models/ApiErrorResponse";
import { activityQueryKeys } from "../../../index/hooks/useRecentActivities";
import jobApplicationService from "../../api/jobApplicationService";
import { toKnownApplicationType } from "../../models/ApplicationType";
import type { JobApplicationDto } from "../../models/JobApplicationDto";
import type { UpdateJobApplicationDto } from "../../models/UpdateJobApplicationDto";
import { ApplicationFormModal, type ApplicationFormValues } from "./ApplicationFormModal";

interface UpdateModalProps {
    application: JobApplicationDto;
    isOpen: boolean;
    onClose: () => void;
}

function toFormValues(application: JobApplicationDto): ApplicationFormValues {
    return {
        name: application.name,
        city: application.city,
        status: application.status,
        position: application.position,
        applicationType: toKnownApplicationType(application.applicationType),
        note: application.note,
    };
}

export function UpdateModal({ application, isOpen, onClose }: UpdateModalProps) {

    const queryClient = useQueryClient();

    const { mutate: updateJobApplication, isPending } = useMutation<void, AxiosError<ApiErrorResponse>, UpdateJobApplicationDto>({
        mutationFn: (dto: UpdateJobApplicationDto) => jobApplicationService.updateJobApplication(application.id, dto),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ["applications"] });
            queryClient.invalidateQueries({ queryKey: activityQueryKeys.all });
            queryClient.invalidateQueries({ queryKey: ["analytics"] });
            onClose();
            toast.success("Changes saved.");
        },
        onError: (error) => {
            toast.error(error.response?.data?.message ?? "Failed to save the changes. Please try again.");
        },
    });

    if (!isOpen) {
        return null;
    }

    return (
        <ApplicationFormModal
            title={`Edit ${application.name}`}
            submitLabel="Save changes"
            defaultValues={toFormValues(application)}
            isPending={isPending}
            onSubmit={(values) => updateJobApplication(values)}
            onClose={onClose}
        />
    );
}
