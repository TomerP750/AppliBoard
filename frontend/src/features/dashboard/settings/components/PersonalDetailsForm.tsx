import { useMutation, useQuery } from "@tanstack/react-query";
import { UserIcon } from "lucide-react";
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
        <section className="rounded-2xl border border-black/10 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-dark-surface sm:p-6">

            {/* Title */}

                <header className="flex flex-col mb-6">
                    <h2 className="inline-flex items-center gap-2 text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                        <UserIcon className="h-5 w-5" />
                        <span>Personal Details</span>
                    </h2>
                    <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
                        Update your name and account email address.
                    </p>
                </header>

            <form onSubmit={handleSubmit(handleUpdateUser)} className="flex flex-col gap-5">
                
                <div className="flex items-center gap-2">
                    {/* Avatar url input */}
                    <Badge
                        firstName={user?.firstName}
                        lastName={user?.lastName}
                        avatarUrl={user?.avatarUrl}
                        size="lg"
                        className="rounded-xl" />

                    <Input
                        label="Avatar URL"
                        type="text"
                        placeholder="Enter your avatar URL"
                        autoComplete="avatar-url"
                        error={errors.avatarUrl?.message?.toString()}
                        {...register("avatarUrl")}
                    />
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    <Input
                        label="First Name"
                        type="text"
                        placeholder="Enter your first name"
                        autoComplete="given-name"
                        error={errors.firstName?.message?.toString()}
                        {...register("firstName", {
                            pattern: {
                                value: /^\s*(\p{L}{2,10})?\s*$/u,
                                message: "First name must be 2 to 10 letters",
                            },
                        })}
                    />
                    <Input
                        label="Last Name"
                        type="text"
                        placeholder="Enter your last name"
                        autoComplete="family-name"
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
                    error={errors.email?.message?.toString()}
                    {...register("email", {
                        pattern: {
                            value: /^\S+@\S+\.\S+$/,
                            message: "Enter a valid email address",
                        },
                    })}
                />

                <div className="flex justify-end pt-2">
                    <Button
                        type="submit"
                        loading={isPending}
                        className="rounded-lg bg-brand-primary-strong px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-primary-strong/90 focus:outline-none focus:ring-2 focus:ring-brand-primary/40"
                    >
                        Save Details
                    </Button>
                </div>
            </form>

        </section>
    );
}
