import { useFieldArray, useFormContext } from "react-hook-form";
import { Input } from "../../../shared/ui/Input";
import { TextArea } from "../../../shared/ui/TextArea";
import type { CreateNewCvRequest, CvProject } from "../models/CreateNewCvRequest";
import { CV_FIELD_LIMITS } from "../models/cvFieldLimits";
import { isNotBlank } from "../utils/cvValidation";
import { CvFormSection } from "./CvFormSection";
import { AddItemButton, EmptyListHint, RepeatableItem } from "./RepeatableItem";

const EMPTY_PROJECT: CvProject = {
    name: "",
    description: "",
    url: "",
};

export function CvProjectsSection() {
    const { register, control, formState: { errors } } = useFormContext<CreateNewCvRequest>();
    const { fields, append, remove } = useFieldArray({ control, name: "projects" });

    return (
        <CvFormSection
            title="Projects"
            description="Side projects, open source or portfolio work."
            action={(
                <AddItemButton
                    label="Add project"
                    onClick={() => append(EMPTY_PROJECT)}
                    isAtLimit={fields.length >= CV_FIELD_LIMITS.projectsCount}
                />
            )}
        >
            {fields.length === 0 ? (
                <EmptyListHint>No projects added yet.</EmptyListHint>
            ) : (
                <div className="flex flex-col gap-4">
                    {fields.map((field, index) => {
                        const itemErrors = errors.projects?.[index];

                        return (
                            <RepeatableItem key={field.id} label={`Project ${index + 1}`} onRemove={() => remove(index)}>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <Input
                                        label="Project name"
                                        required
                                        maxLength={CV_FIELD_LIMITS.projectName}
                                        error={itemErrors?.name?.message}
                                        {...register(`projects.${index}.name`, { required: "Enter the project name", validate: isNotBlank })}
                                    />
                                    <Input
                                        label="Link"
                                        type="url"
                                        maxLength={CV_FIELD_LIMITS.url}
                                        {...register(`projects.${index}.url`)}
                                    />
                                    <div className="sm:col-span-2">
                                        <TextArea
                                            label="Description *"
                                            rows={3}
                                            maxLength={CV_FIELD_LIMITS.longDescription}
                                            error={itemErrors?.description?.message}
                                            {...register(`projects.${index}.description`, {
                                                required: "Describe the project",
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
