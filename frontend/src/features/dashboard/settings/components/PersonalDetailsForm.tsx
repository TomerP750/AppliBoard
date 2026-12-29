import { useMutation, useQuery } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../../shared/ui/Button";
import { Input } from "../../../../shared/ui/Input";
import userService from "../api/userService";
import type { UpdateUserDto } from "../models/UpdateUserDto";
import { Badge } from "../../../../shared/ui/Badge";
import type { UserDto } from "../../../../shared/models/UserDto";
import { toast } from "react-toastify";
import type { AxiosError } from "axios";
import type { ApiErrorResponse } from "../../../../shared/models/ApiErrorResponse";
import { SettingsSection } from "./SettingsSection";

const fieldClassName = "min-h-11 rounded-none!";

export function PersonalDetailsForm() {

    const navigate = useNavigate();

    const { register, handleSubmit, formState: { errors } } = useForm<UpdateUserDto>();

    const { mutate: updateUser, isPending } = useMutation<void, AxiosError<ApiErrorResponse>, UpdateUserDto>({
        mutationFn: (dto: UpdateUserDto) => userService.updateUser(dto),
        onSuccess: () => {
            navigate("/dashboard");
            toast.success("User updated successfully.");
        },
        onError: (error) => {
            toast.error(error.response?.data?.message ?? "Failed to update user. Please try again.");
        },
    });

    const handleUpdateUser = (dto: UpdateUserDto) => {
        updateUser(dto);
    };

    const { data: user } = useQuery<UserDto>({
        queryKey: ["user"],
        queryFn: () => userService.me(),
    });

    return (
        <SettingsSection
            title="Personal details"
            description="Your name, email and picture. Fill in only what you want to change."
        >
            <form onSubmit={handleSubmit(handleUpdateUser)} className="flex flex-col gap-5">

                <div className="flex items-center gap-4">
                    <Badge
                        firstName={user?.firstName}
                        lastName={user?.lastName}
                        avatarUrl={user?.avatarUrl}
                        size="lg"
                    />

                    <div className="min-w-0 flex-1">
                        <Input
                            label="Picture URL"
                            type="text"
                            placeholder="Enter a link to your picture"
                            autoComplete="avatar-url"
                            className={fieldClassName}
                            error={errors.avatarUrl?.message?.toString()}
                            {...register("avatarUrl")}
                        />
                    </div>
                </div>

                <div className="grid items-start gap-5 sm:grid-cols-2">
                    <Input
                        label="First name"
                        type="text"
                        placeholder="Enter your first name"
                        autoComplete="given-name"
                        className={fieldClassName}
                        error={errors.firstName?.message?.toString()}
                        {...register("firstName", {
                            pattern: {
                                value: /^\s*(\p{L}{2,10})?\s*$/u,
                                message: "First name must be 2 to 10 letters",
                            },
                        })}
                    />
                    <Input
                        label="Last name"
                        type="text"
                        placeholder="Enter your last name"
                        autoComplete="family-name"
                        className={fieldClassName}
                        error={errors.lastName?.message?.toString()}
                        {...register("lastName", {
                            pattern: {
                                value: /^\s*(\p{L}{2,10})?\s*$/u,
                                message: "Last name must be 2 to 10 letters",
                            },
                        })}
                    />
                </div>

                <Input
                    label="Email"
                    type="email"
                    placeholder="name@example.com"
                    autoComplete="email"
                    className={fieldClassName}
                    error={errors.email?.message?.toString()}
                    {...register("email", {
                        pattern: {
                            value: /^\S+@\S+\.\S+$/,
                            message: "Enter a valid email address",
                        },
                    })}
                />

                <Button type="submit" loading={isPending} className="min-h-11 min-w-36 self-start rounded-none!">
                    Save details
                </Button>
            </form>
        </SettingsSection>
    );
}
