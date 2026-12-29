import { useId } from "react";
import { useForm, type DefaultValues } from "react-hook-form";
import { Button } from "../../../../../shared/ui/Button";
import { Input } from "../../../../../shared/ui/Input";
import { Modal } from "../../../../../shared/ui/Modal";
import { TextArea } from "../../../../../shared/ui/TextArea";
import { getSelectClassName } from "../../../../../shared/ui/fieldClassNames";
import { toTitleCase } from "../../../../../shared/util/toTitleCase";
import { ApplicationType, applicationTypeLabels } from "../../models/ApplicationType";
import type { CreateJobApplicationDto } from "../../models/CreateJobApplicationDto";
import { Position } from "../../models/Position";
import { STATUS_ORDER } from "../../models/Status";
import { StageBars } from "../ApplicationStage";

/** The create and update requests have the same fields. */
export type ApplicationFormValues = CreateJobApplicationDto;

type ApplicationFormModalProps = {
    title: string;
    submitLabel: string;
    defaultValues: DefaultValues<ApplicationFormValues>;
    isPending: boolean;
    onSubmit: (values: ApplicationFormValues) => void;
    onClose: () => void;
};

const labelClassName = "text-sm font-medium text-zinc-700 dark:text-zinc-300";
const fieldClassName = "min-h-11 rounded-none!";

/** Same limits as the backend, so mistakes show up before the form is sent. */
function validateLength(label: string, minLength: number, maxLength: number) {
    return (value: string) => {
        const length = value.trim().length;
        return (length >= minLength && length <= maxLength) || `${label} must be ${minLength} to ${maxLength} characters`;
    };
}

/** The form for adding and editing an application. Render it only while open, so it always starts from defaultValues. */
export function ApplicationFormModal({ title, submitLabel, defaultValues, isPending, onSubmit, onClose }: ApplicationFormModalProps) {
    const formId = useId();
    const { register, handleSubmit, formState: { errors } } = useForm<ApplicationFormValues>({ defaultValues });

    const handleValidSubmit = (values: ApplicationFormValues) => {
        onSubmit({ ...values, name: values.name.trim(), city: values.city.trim() });
    };

    return (
        <Modal
            isOpen
            onClose={onClose}
            title={title}
            size="lg"
            footer={
                <>
                    <Button variant="secondary" onClick={onClose} disabled={isPending} className="min-h-11 rounded-none!">
                        Cancel
                    </Button>
                    {/* Outside the form element, so the footer stays visible while the fields scroll. */}
                    <Button type="submit" form={formId} loading={isPending} className="min-h-11 rounded-none!">
                        {submitLabel}
                    </Button>
                </>
            }
        >
            <form id={formId} onSubmit={handleSubmit(handleValidSubmit)} noValidate>
                <fieldset disabled={isPending} className="flex min-w-0 flex-col gap-5">
                    <div className="grid items-start gap-5 sm:grid-cols-2">
                        <Input
                            label="Company"
                            data-autofocus
                            className={fieldClassName}
                            error={errors.name?.message}
                            {...register("name", {
                                required: "Enter the company name",
                                validate: validateLength("Company", 2, 30),
                            })}
                        />
                        <Input
                            label="City"
                            className={fieldClassName}
                            error={errors.city?.message}
                            {...register("city", {
                                required: "Enter the city",
                                validate: validateLength("City", 2, 20),
                            })}
                        />
                    </div>

                    <fieldset className="min-w-0">
                        <legend className={`mb-1.5 ${labelClassName}`}>Stage</legend>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
                            {STATUS_ORDER.map((status) => (
                                <label
                                    key={status}
                                    className="relative flex min-h-11 cursor-pointer items-center gap-3 border border-field-border p-3 text-sm text-zinc-700 transition-colors last:col-span-2 hover:bg-zinc-50 has-checked:border-brand-primary-strong has-checked:bg-brand-primary/10 has-checked:font-semibold has-checked:text-zinc-950 has-checked:ring-1 has-checked:ring-inset has-checked:ring-brand-primary-strong has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-brand-primary sm:flex-col sm:items-start sm:gap-2 sm:last:col-span-1 dark:text-zinc-300 dark:hover:bg-white/5 dark:has-checked:border-brand-secondary dark:has-checked:bg-brand-primary/20 dark:has-checked:text-white dark:has-checked:ring-brand-secondary"
                                >
                                    <input type="radio" value={status} className="sr-only" {...register("status")} />
                                    <StageBars status={status} />
                                    {toTitleCase(status)}
                                </label>
                            ))}
                        </div>
                    </fieldset>

                    <div className="grid items-start gap-5 sm:grid-cols-2">
                        <div className="flex flex-col gap-1.5">
                            <label htmlFor={`${formId}-position`} className={labelClassName}>Position</label>
                            <select
                                id={`${formId}-position`}
                                defaultValue=""
                                aria-invalid={errors.position ? true : undefined}
                                aria-describedby={errors.position ? `${formId}-position-error` : undefined}
                                className={`${getSelectClassName(Boolean(errors.position))} ${fieldClassName}`}
                                {...register("position", { required: "Choose a position" })}
                            >
                                <option value="" disabled>Choose a position</option>
                                {Object.values(Position).map((position) => (
                                    <option key={position} value={position}>{toTitleCase(position)}</option>
                                ))}
                            </select>
                            {errors.position && (
                                <p id={`${formId}-position-error`} role="alert" className="text-sm text-red-600 dark:text-red-400">
                                    {errors.position.message}
                                </p>
                            )}
                        </div>

                        <div className="flex flex-col gap-1.5">
                            <label htmlFor={`${formId}-type`} className={labelClassName}>Type</label>
                            <select
                                id={`${formId}-type`}
                                className={`${getSelectClassName()} ${fieldClassName}`}
                                {...register("applicationType")}
                            >
                                {Object.values(ApplicationType).map((applicationType) => (
                                    <option key={applicationType} value={applicationType}>
                                        {applicationTypeLabels[applicationType]}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <TextArea
                        label="Note (optional)"
                        rows={3}
                        placeholder="Contact name, next step, link to the job post"
                        className="rounded-none!"
                        error={errors.note?.message}
                        {...register("note", {
                            maxLength: { value: 500, message: "Note can be up to 500 characters" },
                        })}
                    />
                </fieldset>
            </form>
        </Modal>
    );
}
