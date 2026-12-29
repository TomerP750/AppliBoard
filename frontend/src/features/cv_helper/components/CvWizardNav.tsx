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
    return (
        <div className={`flex gap-3 ${isLastStep ? "flex-col sm:flex-row sm:items-center sm:gap-6" : "items-center"}`}>
            {!isFirstStep && (
                <Button
                    variant="secondary"
                    leftIcon={<ArrowLeft size={16} aria-hidden="true" />}
                    onClick={onBack}
                    className="min-h-11 shrink-0 self-start rounded-none! sm:self-auto"
                >
                    Back
                </Button>
            )}
            {isLastStep ? (
                <CvReviewPreview submitLabel={submitLabel} />
            ) : (
                // A submit button, so Enter in a field also moves on; the form decides whether it's "next" or "submit".
                <Button
                    type="submit"
                    rightIcon={<ArrowRight size={16} aria-hidden="true" />}
                    className="ml-auto min-h-11 min-w-32 rounded-none!"
                >
                    Next
                </Button>
            )}
        </div>
    );
}
