import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "../../../shared/ui/Button";
import { CvReviewPreview } from "./CvReviewPreview";

type CvWizardNavProps = {
    isFirstStep: boolean;
    isLastStep: boolean;
    submitLabel: string;
    onBack: () => void;
};

/** Back and Next for the wizard. On the last step, Next becomes the form's submit button. */
export function CvWizardNav({ isFirstStep, isLastStep, submitLabel, onBack }: CvWizardNavProps) {
    if (isLastStep) {
        return (
            <div className="flex flex-col gap-3">
                <CvReviewPreview submitLabel={submitLabel} />
                <Button variant="ghost" className="self-start" leftIcon={<ArrowLeft size={16} aria-hidden="true" />} onClick={onBack}>
                    Back
                </Button>
            </div>
        );
    }

    return (
        <div className="flex items-center justify-between gap-3">
            {isFirstStep ? <span /> : (
                <Button variant="secondary" leftIcon={<ArrowLeft size={16} aria-hidden="true" />} onClick={onBack}>
                    Back
                </Button>
            )}
            {/* A submit button, so Enter in a field also moves on; the form decides whether it's "next" or "submit". */}
            <Button type="submit" rightIcon={<ArrowRight size={16} aria-hidden="true" />}>
                Next
            </Button>
        </div>
    );
}
