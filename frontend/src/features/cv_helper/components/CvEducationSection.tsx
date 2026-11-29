import { useFieldArray, useFormContext } from "react-hook-form";
import { Input } from "../../../shared/ui/Input";
import type { CreateNewCvRequest, CvEducation } from "../models/CreateNewCvRequest";
import { CV_FIELD_LIMITS } from "../models/cvFieldLimits";
import { isNotBlank } from "../utils/cvValidation";
import { CvFormSection } from "./CvFormSection";
import { AddItemButton, EmptyListHint, RepeatableItem } from "./RepeatableItem";

const EMPTY_EDUCATION: CvEducation = {
    institution: "",
    qualification: "",
    startDate: "",
    endDate: "",
};

export function CvEducationSection() {
    const { register, control, formState: { errors } } = useFormContext<CreateNewCvRequest>();
    const { fields, append, remove } = useFieldArray({ control, name: "education" });

    return (
        <CvFormSection
            title="Education"
            description="Degrees, courses and bootcamps."
            action={(
                <AddItemButton
                    label="Add education"
                    onClick={() => append(EMPTY_EDUCATION)}
                    isAtLimit={fields.length >= CV_FIELD_LIMITS.educationCount}
                />
            )}
        >
            {fields.length === 0 ? (
                <EmptyListHint>No education added yet.</EmptyListHint>
            ) : (
                <div className="flex flex-col gap-4">
                    {fields.map((field, index) => {
                        const itemErrors = errors.education?.[index];

                        return (
                            <RepeatableItem key={field.id} label={`Education ${index + 1}`} onRemove={() => remove(index)}>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <Input
                                        label="Institution"
                                        required
                                        maxLength={CV_FIELD_LIMITS.institution}
                                        error={itemErrors?.institution?.message}
                                        {...register(`education.${index}.institution`, { required: "Enter the institution", validate: isNotBlank })}
                                    />
                                    <Input
                                        label="Qualification"
                                        required
                                        maxLength={CV_FIELD_LIMITS.qualification}
                                        error={itemErrors?.qualification?.message}
                                        {...register(`education.${index}.qualification`, { required: "Enter the qualification", validate: isNotBlank })}
                                    />
                                    <Input label="Start date" type="month" {...register(`education.${index}.startDate`)} />
                                    <Input
                                        label="End date"
                                        type="month"
                                        helperText="Leave empty if you're still studying."
                                        {...register(`education.${index}.endDate`)}
                                    />
                                </div>
                            </RepeatableItem>
                        );
                    })}
                </div>
            )}
        </CvFormSection>
    );
}
