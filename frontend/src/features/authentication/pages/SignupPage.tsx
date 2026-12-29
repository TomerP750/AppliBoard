import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { AuthFormCard } from "../components/AuthFormCard";
import { AUTH_INPUT_CLASS_NAME } from "../utils/authStyles";
import type { SignupRequestDto } from "../models/SignupRequestDto";
import { Input } from "../../../shared/ui/Input";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import type { ApiErrorResponse } from "../../../shared/models/ApiErrorResponse";
import { useAuth } from "../contexts/AuthContext";
import { toast } from "react-toastify";

export function SignupPage() {

    const navigate = useNavigate();

    const { signup: authSignup } = useAuth();

    const { register, handleSubmit, formState: { errors } } = useForm<SignupRequestDto>();

    const { mutate: signup, isPending } = useMutation<void, AxiosError<ApiErrorResponse>, SignupRequestDto>({
        mutationFn: (dto: SignupRequestDto) => authSignup(dto),
        onSuccess: () => {
            navigate("/dashboard");
        },
        onError: (error: AxiosError<ApiErrorResponse>) => {
            toast.error(error.response?.data?.message ?? "Signup failed. Please try again.");
        },
    });

    const handleSignup = (dto: SignupRequestDto) => {
        signup(dto);
    };

    return (
        <AuthFormCard
            title="Create your account"
            subtitle="Start tracking your job applications in one place."
            onSubmit={handleSubmit(handleSignup)}
            submit={{ label: "Create account", isPending }}
            switchLink={{ prompt: "Already have an account?", linkTo: "/auth/login", linkLabel: "Sign in" }}
        >
                <div className="grid gap-5 sm:grid-cols-2">
                    <Input
                        id="firstName"
                        type="text"
                        label="First name"
                        {...register("firstName", {
                            required: "First name is required",
                            pattern: { value: /^\s*\p{L}{2,10}\s*$/u, message: "First name must be 2 to 10 letters" },
                        })}
                        required
                        placeholder="John"
                        autoComplete="given-name"
                        className={AUTH_INPUT_CLASS_NAME}
                        error={errors.firstName?.message?.toString()}
                    />

                    <Input
                        id="lastName"
                        type="text"
                        label="Last name"
                        {...register("lastName", {
                            required: "Last name is required",
                            pattern: { value: /^\s*\p{L}{2,10}\s*$/u, message: "Last name must be 2 to 10 letters" },
                        })}
                        required
                        placeholder="Doe"
                        autoComplete="family-name"
                        className={AUTH_INPUT_CLASS_NAME}
                        error={errors.lastName?.message?.toString()}
                    />

                </div>

                <Input
                    id="email"
                    type="email"
                    label="Email"
                    {...register("email", {
                        required: "Email is required",
                        pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email address" },
                    })}
                    required
                    placeholder="name@example.com"
                    autoComplete="email"
                    className={AUTH_INPUT_CLASS_NAME}
                    error={errors.email?.message?.toString()}
                />

                <Input
                    id="password"
                    type="password"
                    label="Password"
                    {...register("password", {
                        required: "Password is required",
                        minLength: { value: 8, message: "Password must be at least 8 characters" },
                    })}
                    required
                    placeholder="Create a password"
                    autoComplete="new-password"
                    className={AUTH_INPUT_CLASS_NAME}
                    helperText="At least 8 characters"
                    error={errors.password?.message?.toString()}
                />

                <Input
                    id="confirmPassword"
                    type="password"
                    label="Confirm password"
                    {...register("confirmPassword", {
                        required: "Please confirm your password",
                        validate: (value, { password }) => value === password || "Passwords don't match",
                    })}
                    required={true}
                    placeholder="Re-enter your password"
                    autoComplete="new-password"
                    className={AUTH_INPUT_CLASS_NAME}
                    error={errors.confirmPassword?.message?.toString()}
                />
        </AuthFormCard>
    )
}