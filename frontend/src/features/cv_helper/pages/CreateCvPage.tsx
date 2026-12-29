import { useRef, useState, type ComponentType, type FormEvent } from "react";
import { Controller, FormProvider, useForm, useFormContext } from "react-hook-form";
import { toast } from "react-toastify";
import { CvBackgroundAndSkills } from "../components/CvBackgroundAndSkills";
import { CvEducationSection } from "../components/CvEducationSection";
import { CvExperienceSection } from "../components/CvExperienceSection";
import { CvFormSection } from "../components/CvFormSection";
import { CvLayoutPicker } from "../components/CvLayoutPicker";
import { CvPersonalDetails } from "../components/CvPersonalDetails";
import { CvProjectsSection } from "../components/CvProjectsSection";
import { CvWizardNav } from "../components/CvWizardNav";
import { CvWizardSteps } from "../components/CvWizardSteps";
import { CvWorkspace } from "../components/CvWorkspace";
import { JobDescriptionCard } from "../components/JobDescriptionCard";
import { CvColumnLayout } from "../models/CvColumnLayout";
import type { CreateNewCvRequest } from "../models/CreateNewCvRequest";

const EMPTY_CREATE_CV_FORM: CreateNewCvRequest = {
    name: "",
    title: "",
    phoneNumber: "",
    email: "",
    location: "",
    linkedInUrl: "",
    githubUrl: "",
    professionalBackground: "",
    technologies: [],
    experience: [],
    education: [],
    projects: [],
    jobListingDescription: "",
    cvLayout: CvColumnLayout.SINGLE_COLUMN,
};

function CvLayoutField() {
    const { control } = useFormContext<CreateNewCvRequest>();

    return (
        <CvFormSection>
            <Controller
                control={control}
                name="cvLayout"
                render={({ field }) => <CvLayoutPicker value={field.value} onChange={field.onChange} />}
            />
        </CvFormSection>
    );
}

function BasicsStep() {
    return (
        <>
            <CvLayoutField />
            <CvPersonalDetails />
        </>
    );
}

function HistoryStep() {
    return (
        <>
            <CvExperienceSection />
            <CvEducationSection />
        </>
    );
}

function ProjectsAndJobStep() {
    return (
        <>
            <CvProjectsSection />
            <JobDescriptionCard isRequired={false} />
        </>
    );
}

type WizardStep = {
    label: string;
    /** Validated before moving on, so errors show on the step that has them. */
    fields: (keyof CreateNewCvRequest)[];
    Content: ComponentType;
};

const WIZARD_STEPS: WizardStep[] = [
    {
        label: "Basics",
        fields: ["cvLayout", "name", "title", "email", "phoneNumber", "location", "linkedInUrl", "githubUrl"],
        Content: BasicsStep,
    },
    { label: "Skills", fields: ["professionalBackground", "technologies"], Content: CvBackgroundAndSkills },
    { label: "Experience", fields: ["experience", "education"], Content: HistoryStep },
    { label: "Projects and job", fields: ["projects", "jobListingDescription"], Content: ProjectsAndJobStep },
];

const LAST_STEP_INDEX = WIZARD_STEPS.length - 1;

export default function CreateCvPage() {
    const form = useForm<CreateNewCvRequest>({ defaultValues: EMPTY_CREATE_CV_FORM });
    const [currentStepIndex, setCurrentStepIndex] = useState(0);
    const stepContentRef = useRef<HTMLDivElement>(null);

    const currentStep = WIZARD_STEPS[currentStepIndex];
    const isLastStep = currentStepIndex === LAST_STEP_INDEX;

    // Not sent anywhere yet: the backend has no create endpoint.
    const handleValidCv = () => {
        toast.info("Your CV details are complete. Creating the CV isn't available yet.");
    };

    const goToStep = (stepIndex: number) => {
        setCurrentStepIndex(stepIndex);
        stepContentRef.current?.scrollTo({ top: 0 });
    };

    const goToNextStep = async () => {
        const isStepValid = await form.trigger(currentStep.fields);
        if (isStepValid) goToStep(currentStepIndex + 1);
    };

    // Enter or "Next" moves one step on; only the last step really submits.
    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        if (isLastStep) {
            form.handleSubmit(handleValidCv)(event);
            return;
        }
        event.preventDefault();
        goToNextStep();
    };

    const { Content } = currentStep;

    return (
        <CvWorkspace title="Create a new CV" description="Four short steps: your basics, skills, experience, and projects.">
            <FormProvider {...form}>
                <form noValidate onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col gap-4">
                    <div className="shrink-0">
                        <CvWizardSteps
                            stepLabels={WIZARD_STEPS.map((step) => step.label)}
                            currentStepIndex={currentStepIndex}
                            onStepSelect={goToStep}
                        />
                    </div>
                    {/* Only the step's fields scroll; the steps above and the buttons below stay in view. */}
                    <div
                        ref={stepContentRef}
                        className="-mx-1 min-h-0 flex-1 divide-y divide-zinc-200 overflow-y-auto px-1 *:py-8 *:first:pt-3 dark:divide-white/10"
                    >
                        <Content />
                    </div>
                    <div className="shrink-0 border-t border-zinc-200 pt-4 dark:border-white/10">
                        <CvWizardNav
                            isFirstStep={currentStepIndex === 0}
                            isLastStep={isLastStep}
                            submitLabel="Create CV"
                            onBack={() => goToStep(currentStepIndex - 1)}
                        />
                    </div>
                </form>
            </FormProvider>
        </CvWorkspace>
    );
}
