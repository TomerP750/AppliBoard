import { useFieldArray, useFormContext } from "react-hook-form";
import { Input } from "../../../shared/ui/Input";
import { TextArea } from "../../../shared/ui/TextArea";
import type { CreateNewCvRequest, CvExperience } from "../models/CreateNewCvRequest";
import { CV_FIELD_LIMITS } from "../models/cvFieldLimits";
import { isNotBlank } from "../utils/cvValidation";
import { CvFormSection } from "./CvFormSection";
import { AddItemButton, EmptyListHint, RepeatableItem } from "./RepeatableItem";

const EMPTY_EXPERIENCE: CvExperience = {
    jobTitle: "",
    company: "",
    startDate: "",
    endDate: "",
    responsibilitiesAndAchievements: "",
};

export function CvExperienceSection() {
    const { register, control, formState: { errors } } = useFormContext<CreateNewCvRequest>();
    const { fields, append, remove } = useFieldArray({ control, name: "experience" });

    return (
        <CvFormSection
            title="Experience"
            description="Most recent first."
            action={(
                <AddItemButton
                    label="Add experience"
                    onClick={() => append(EMPTY_EXPERIENCE)}
                    isAtLimit={fields.length >= CV_FIELD_LIMITS.experienceCount}
                />
            )}
        >
            {fields.length === 0 ? (
                <EmptyListHint>No experience added yet.</EmptyListHint>
            ) : (
                <div className="flex flex-col gap-4">
                    {fields.map((field, index) => {
                        const itemErrors = errors.experience?.[index];

                        return (
                            <RepeatableItem key={field.id} label={`Experience ${index + 1}`} onRemove={() => remove(index)}>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <Input
                                        label="Job title"
                                        required
                                        maxLength={CV_FIELD_LIMITS.jobTitle}
                                        error={itemErrors?.jobTitle?.message}
                                        {...register(`experience.${index}.jobTitle`, { required: "Enter the job title", validate: isNotBlank })}
                                    />
                                    <Input
                                        label="Company"
                                        required
                                        maxLength={CV_FIELD_LIMITS.company}
                                        error={itemErrors?.company?.message}
                                        {...register(`experience.${index}.company`, { required: "Enter the company", validate: isNotBlank })}
                                    />
                                    <Input
                                        label="Start date"
                                        type="month"
                                        required
                                        error={itemErrors?.startDate?.message}
                                        {...register(`experience.${index}.startDate`, { required: "Enter the start date" })}
                                    />
                                    <Input
                                        label="End date"
                                        type="month"
                                        helperText="Leave empty if you still work here."
                                        {...register(`experience.${index}.endDate`)}
                                    />
                                    <div className="sm:col-span-2">
                                        <TextArea
                                            label="Responsibilities and achievements *"
                                            rows={4}
                                            maxLength={CV_FIELD_LIMITS.longDescription}
                                            error={itemErrors?.responsibilitiesAndAchievements?.message}
                                            {...register(`experience.${index}.responsibilitiesAndAchievements`, {
                                                required: "Describe what you did in this role",
                                                validate: isNotBlank,
                                            })}
                                        />
                                    </div>
                                </div>
                            </RepeatableItem>
                        );
                    })}
                </div>
            )}
        </CvFormSection>
    );
}
