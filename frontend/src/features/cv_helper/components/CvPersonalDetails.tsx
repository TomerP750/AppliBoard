import { useFormContext } from "react-hook-form";
import { Input } from "../../../shared/ui/Input";
import type { CreateNewCvRequest } from "../models/CreateNewCvRequest";
import { CV_FIELD_LIMITS } from "../models/cvFieldLimits";
import { isNotBlank, PERSON_NAME_PATTERN } from "../utils/cvValidation";
import { CvFormSection } from "./CvFormSection";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function CvPersonalDetails() {
    const { register, formState: { errors } } = useFormContext<CreateNewCvRequest>();

    return (
        <CvFormSection title="Personal details" description="Shown at the top of your CV.">
            <div className="grid gap-4 sm:grid-cols-2">
                <Input
                    label="Full name"
                    required
                    autoComplete="name"
                    maxLength={CV_FIELD_LIMITS.name}
                    error={errors.name?.message}
                    {...register("name", {
                        required: "Enter your full name",
                        // Trim first, so a stray space at the start or end isn't reported as an error.
                        setValueAs: (value: string) => value.trim(),
                        pattern: {
                            value: PERSON_NAME_PATTERN,
                            message: "Use letters only, with spaces, hyphens or apostrophes between names",
                        },
                    })}
                />
                <Input
                    label="Title"
                    required
                    autoComplete="organization-title"
                    maxLength={CV_FIELD_LIMITS.title}
                    error={errors.title?.message}
                    {...register("title", { required: "Enter your professional title", validate: isNotBlank })}
                />
                <Input
                    label="Email"
                    type="email"
                    required
                    autoComplete="email"
                    maxLength={CV_FIELD_LIMITS.email}
                    error={errors.email?.message}
                    {...register("email", {
                        required: "Enter your email",
                        pattern: { value: EMAIL_PATTERN, message: "Enter a valid email address" },
                    })}
                />
                <Input
                    label="Phone number"
                    type="tel"
                    autoComplete="tel"
                    maxLength={CV_FIELD_LIMITS.phoneNumber}
                    {...register("phoneNumber")}
                />
                <Input
                    label="Location"
                    autoComplete="address-level2"
                    maxLength={CV_FIELD_LIMITS.location}
                    {...register("location")}
                />
                <Input
                    label="LinkedIn URL"
                    type="url"
                    maxLength={CV_FIELD_LIMITS.url}
                    {...register("linkedInUrl")}
                />
                <Input
                    label="GitHub URL"
                    type="url"
                    maxLength={CV_FIELD_LIMITS.url}
                    {...register("githubUrl")}
                />
            </div>
        </CvFormSection>
    );
}
