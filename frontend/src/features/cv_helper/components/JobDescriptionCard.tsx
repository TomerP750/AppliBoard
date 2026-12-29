import { useFormContext } from "react-hook-form";
import { TextArea } from "../../../shared/ui/TextArea";
import { Button } from "../../../shared/ui/Button";
import { CV_FIELD_LIMITS } from "../models/cvFieldLimits";
import { isNotBlank } from "../utils/cvValidation";
import { CvFormSection } from "./CvFormSection";

/** Both CV forms send the job text under this field name. */
type JobDescriptionFields = {
    jobListingDescription: string;
};

type JobDescriptionCardProps = {
    /** Required when adjusting a CV, optional when creating one. */
    isRequired: boolean;
};

export function JobDescriptionCard({ isRequired }: JobDescriptionCardProps) {
    const { register, watch, setValue, formState: { errors } } = useFormContext<JobDescriptionFields>();
    const description = watch("jobListingDescription") ?? "";

    return (
        <CvFormSection
            title={isRequired ? "Job description *" : "Job description"}
            description={isRequired
                ? "Paste the requirements for the role you want."
                : "Optional. Paste a job listing to tailor the CV to it."}
        >
            <TextArea
                aria-label="Job description"
                rows={8}
                maxLength={CV_FIELD_LIMITS.jobListingDescription}
                error={errors.jobListingDescription?.message}
                className="min-h-56 leading-6"
                {...register("jobListingDescription", isRequired
                    ? { required: "Paste the job description", validate: isNotBlank }
                    : undefined)}
            />
            <div className="mt-1 flex items-center justify-between gap-3">
                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                    {description.length.toLocaleString()} / {CV_FIELD_LIMITS.jobListingDescription.toLocaleString()} characters
                </p>
                <Button
                    variant="ghost"
                    size="sm"
                    disabled={!description}
                    className="min-h-11 rounded-none!"
                    onClick={() => setValue("jobListingDescription", "", { shouldValidate: false })}
                >
                    Clear text
                </Button>
            </div>
        </CvFormSection>
    );
}
