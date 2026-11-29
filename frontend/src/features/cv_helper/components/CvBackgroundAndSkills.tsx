import { useState, type KeyboardEvent } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { XIcon } from "lucide-react";
import { Input } from "../../../shared/ui/Input";
import { TextArea } from "../../../shared/ui/TextArea";
import type { CreateNewCvRequest } from "../models/CreateNewCvRequest";
import { CV_FIELD_LIMITS } from "../models/cvFieldLimits";
import { CvFormSection } from "./CvFormSection";

type TechnologiesInputProps = {
    technologies: string[];
    onChange: (technologies: string[]) => void;
};

/** Type a technology and press Enter or comma to add it as a chip. */
function TechnologiesInput({ technologies, onChange }: TechnologiesInputProps) {
    const [draft, setDraft] = useState("");
    const isAtLimit = technologies.length >= CV_FIELD_LIMITS.technologiesCount;

    const addDraft = () => {
        const technology = draft.trim();
        const isDuplicate = technologies.some((existing) => existing.toLowerCase() === technology.toLowerCase());
        if (technology && !isDuplicate && !isAtLimit) {
            onChange([...technologies, technology]);
        }
        setDraft("");
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "Enter" || event.key === ",") {
            event.preventDefault();
            addDraft();
        }
    };

    return (
        <div className="flex flex-col gap-3">
            <Input
                label="Technologies"
                helperText={isAtLimit ? "You've reached the limit of 100." : "Press Enter or comma to add each one."}
                maxLength={CV_FIELD_LIMITS.technology}
                disabled={isAtLimit}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                onKeyDown={handleKeyDown}
                onBlur={addDraft}
            />
            {technologies.length > 0 && (
                <ul aria-label="Added technologies" className="flex flex-wrap gap-2">
                    {technologies.map((technology) => (
                        <li
                            key={technology}
                            className="inline-flex items-center gap-1 rounded-full bg-brand-primary/10 py-1 pl-3 pr-1 text-sm font-medium text-brand-primary-strong dark:bg-brand-primary/15 dark:text-indigo-300"
                        >
                            {technology}
                            <button
                                type="button"
                                aria-label={`Remove ${technology}`}
                                onClick={() => onChange(technologies.filter((existing) => existing !== technology))}
                                className="inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-full hover:bg-brand-primary/20 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40"
                            >
                                <XIcon size={12} aria-hidden="true" />
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export function CvBackgroundAndSkills() {
    const { register, control, watch } = useFormContext<CreateNewCvRequest>();
    const backgroundLength = watch("professionalBackground")?.length ?? 0;

    return (
        <CvFormSection title="Background and skills" description="A short summary and the technologies you work with.">
            <div className="flex flex-col gap-5">
                <TextArea
                    label="Professional background"
                    rows={5}
                    maxLength={CV_FIELD_LIMITS.professionalBackground}
                    helperText={`${backgroundLength.toLocaleString()} / ${CV_FIELD_LIMITS.professionalBackground.toLocaleString()} characters`}
                    {...register("professionalBackground")}
                />
                <Controller
                    control={control}
                    name="technologies"
                    render={({ field }) => (
                        <TechnologiesInput technologies={field.value} onChange={field.onChange} />
                    )}
                />
            </div>
        </CvFormSection>
    );
}
