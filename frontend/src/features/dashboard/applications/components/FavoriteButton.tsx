import { StarIcon } from "lucide-react";
import { Button } from "../../../../shared/ui/Button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import jobApplicationService from "../api/jobApplicationService";
import type { JobApplicationDto } from "../models/JobApplicationDto";
import type { PageResponse } from "../../../../shared/models/PageResponse";

interface FavoriteButtonProps {
    applicationId: string;
    isFavorite: boolean;
    /** Layout and focus classes shared with the card's other icon actions. */
    className?: string;
}

export function FavoriteButton({ applicationId, isFavorite, className = "" }: FavoriteButtonProps) {

    const queryClient = useQueryClient();

    const { mutate: toggleFavorite } = useMutation<boolean>({
        mutationFn: () => jobApplicationService.toggleJobApplicationFavorite(applicationId),
        onSuccess: (isFavoriteFromServer) => {
            queryClient.setQueriesData<PageResponse<JobApplicationDto>>(
                { queryKey: ["applications"] },
                (oldData) => {
                    if (!oldData) return oldData;

                    return {
                        ...oldData,
                        content: oldData.content.map((application: JobApplicationDto) =>
                            application.id === applicationId
                                ? { ...application, isFavorite: isFavoriteFromServer }
                                : application
                        ),
                    };
                }
            );
        },

        onError: (error) => {
            console.error(error);
        },
    });

    const handleToggleFavorite = () => {
        toggleFavorite();
    };

    const stateClassName = isFavorite
        ? "text-brand-primary-strong hover:bg-brand-primary/10 dark:text-brand-secondary"
        : "text-zinc-500 hover:bg-zinc-200/60 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-100";

    return (
        <Button
            variant="headless"
            onClick={handleToggleFavorite}
            leftIcon={<StarIcon size={18} aria-hidden="true" className={isFavorite ? "fill-current" : ""} />}
            aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
            aria-pressed={isFavorite}
            title={isFavorite ? "Remove from favorites" : "Add to favorites"}
            className={`${className} ${stateClassName}`}
        />
    );
}