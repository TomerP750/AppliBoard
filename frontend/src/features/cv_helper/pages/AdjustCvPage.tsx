import { Controller, FormProvider, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { CvFormSection } from "../components/CvFormSection";
import { CvLayoutPicker } from "../components/CvLayoutPicker";
import { CvReviewPreview } from "../components/CvReviewPreview";
import { CvUploadCard } from "../components/CvUploadCard";
import { CvWorkspace } from "../components/CvWorkspace";
import { JobDescriptionCard } from "../components/JobDescriptionCard";
import { CvColumnLayout } from "../models/CvColumnLayout";
import type { CvAdjustRequest } from "../models/CvAdjustRequest";
import { MAX_CV_PDF_SIZE_BYTES } from "../models/cvFieldLimits";

const EMPTY_ADJUST_CV_FORM: CvAdjustRequest = {
    jobListingDescription: "",
    cvLayout: CvColumnLayout.SINGLE_COLUMN,
    cvPdf: null,
};

/** Same rules as the backend: a PDF is required and the upload limit is 5 MB. */
function validateCvPdf(file: File | null) {
    if (!file) return "Upload your CV";
    const isPdf = file.type === "application/pdf" || file.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) return "Upload a PDF file";
    if (file.size > MAX_CV_PDF_SIZE_BYTES) return "The PDF must be 5 MB or smaller";
    return true;
}

export default function AdjustCvPage() {
    const form = useForm<CvAdjustRequest>({ defaultValues: EMPTY_ADJUST_CV_FORM });

    // Not sent yet: POST /api/cv-helper/adjust exists, but this page isn't connected to it.
    const handleValidRequest = () => {
        toast.info("Everything is ready. Adjusting your CV isn't connected yet.");
    };

    return (
        <CvWorkspace title="Adjust your existing CV" description="Upload your CV, paste the job description and choose a layout.">
            <FormProvider {...form}>
                <form noValidate onSubmit={form.handleSubmit(handleValidRequest)} className="flex min-h-0 flex-1 flex-col gap-4">
                    {/* The fields scroll inside the page; the submit footer stays in view. */}
                    <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto p-0.5">
                        <div className="grid gap-5 md:grid-cols-2">
                            <Controller
                                control={form.control}
                                name="cvPdf"
                                rules={{ validate: validateCvPdf }}
                                render={({ field, fieldState }) => (
                                    <CvUploadCard file={field.value} onFileChange={field.onChange} error={fieldState.error?.message} />
                                )}
                            />
                            <JobDescriptionCard isRequired />
                        </div>
                        <CvFormSection>
                            <div className="max-w-2xl">
                                <Controller
                                    control={form.control}
                                    name="cvLayout"
                                    render={({ field }) => <CvLayoutPicker value={field.value} onChange={field.onChange} />}
                                />
                            </div>
                        </CvFormSection>
                    </div>
                    <div className="shrink-0">
                        <CvReviewPreview submitLabel="Adjust CV" />
                    </div>
                </form>
            </FormProvider>
        </CvWorkspace>
    );
}
