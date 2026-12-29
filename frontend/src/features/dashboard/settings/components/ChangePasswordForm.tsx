import { useForm } from "react-hook-form";
import { Input } from "../../../../shared/ui/Input";
import { useMutation } from "@tanstack/react-query";
import type { ChangePasswordDto } from "../models/ChangePasswordDto";
import userService from "../api/userService";
import { Button } from "../../../../shared/ui/Button";
import { toast } from "react-toastify";
import type { AxiosError } from "axios";
import type { ApiErrorResponse } from "../../../../shared/models/ApiErrorResponse";
import { SettingsSection } from "./SettingsSection";

const fieldClassName = "min-h-11 rounded-none!";

export function ChangePasswordForm() {
    
    const { register, handleSubmit, formState: { errors },} = useForm<ChangePasswordDto>();

    const { mutate: changePassword, isPending } = useMutation<void, AxiosError<ApiErrorResponse>, ChangePasswordDto>({
        mutationFn: (dto: ChangePasswordDto) => userService.changePassword(dto),
        onSuccess: () => {
            console.log("Password changed successfully");
        },
        onError: (error) => {
            toast.error(error.response?.data?.message ?? "Failed to change password. Please try again.");
        },
    });

    const onSubmit = (dto: ChangePasswordDto) => {
        changePassword(dto);
    };

    return (
        <SettingsSection
            title="Password"
            description="Changing it logs you out on your other devices."
        >
            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
                <Input
                    label="Current password"
                    type="password"
                    placeholder="Enter your current password"
                    autoComplete="current-password"
                    className={fieldClassName}
                    error={errors.currentPassword?.message?.toString()}
                    {...register("currentPassword", {
                        required: "Current password is required",
                    })}
                />
                <Input
                    label="New password"
                    type="password"
                    placeholder="Enter your new password"
                    autoComplete="new-password"
                    className={fieldClassName}
                    helperText="At least 8 characters"
                    error={errors.newPassword?.message?.toString()}
                    {...register("newPassword", {
                        required: "New password is required",
                        minLength: {
                            value: 8,
                            message: "Password must be at least 8 characters",
                        },
                    })}
                />
                <Input
                    label="Confirm new password"
                    type="password"
                    placeholder="Re-enter your new password"
                    autoComplete="new-password"
                    className={fieldClassName}
                    error={errors.confirmNewPassword?.message?.toString()}
                    {...register("confirmNewPassword", {
                        required: "Please confirm your new password",
                    })}
                />

                <Button type="submit" loading={isPending} className="min-h-11 min-w-36 self-start rounded-none!">
                    Update password
                </Button>
            </form>
        </SettingsSection>
    );
}
