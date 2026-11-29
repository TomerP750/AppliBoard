import { useId, useRef } from "react";
import { FileText, Upload, X } from "lucide-react";
import { Button } from "../../../shared/ui/Button";
import { CvFormSection } from "./CvFormSection";

type CvUploadCardProps = {
    file: File | null;
    onFileChange: (file: File | null) => void;
    error?: string;
};

function formatFileSize(sizeBytes: number) {
    return sizeBytes < 1024 * 1024
        ? `${Math.max(1, Math.round(sizeBytes / 1024))} KB`
        : `${(sizeBytes / (1024 * 1024)).toFixed(1)} MB`;
}

/** Controlled, so the form (React Hook Form Controller) owns and validates the chosen PDF. */
export function CvUploadCard({ file, onFileChange, error }: CvUploadCardProps) {
    const inputId = useId();
    const inputRef = useRef<HTMLInputElement>(null);

    const clearFile = () => {
        onFileChange(null);
        if (inputRef.current) inputRef.current.value = "";
    };

    return (
        <CvFormSection title="CV document *" description="Upload your current CV as a PDF, up to 5 MB.">
            <input
                ref={inputRef}
                id={inputId}
                type="file"
                accept=".pdf,application/pdf"
                className="peer sr-only"
                aria-describedby={`${inputId}-hint${error ? ` ${inputId}-error` : ""}`}
                aria-invalid={error ? true : undefined}
                onChange={(event) => onFileChange(event.target.files?.[0] ?? null)}
            />
            <label
                htmlFor={inputId}
                className={`flex min-h-48 cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed px-4 py-8 text-center transition-colors hover:border-brand-primary hover:bg-brand-primary/5 peer-focus-visible:ring-2 peer-focus-visible:ring-brand-primary/40 dark:hover:bg-brand-primary/10 ${error ? "border-red-500" : "border-zinc-300 dark:border-white/15"}`}
            >
                <Upload aria-hidden="true" className="size-6 text-zinc-500 dark:text-zinc-400" />
                <span className="mt-4 inline-flex min-h-10 items-center rounded-lg bg-brand-primary-strong px-4 text-sm font-medium text-white">
                    {file ? "Replace CV" : "Upload CV"}
                </span>
                <span id={`${inputId}-hint`} className="mt-3 text-xs text-zinc-500 dark:text-zinc-400">PDF only · Select from your device</span>
            </label>

            {error && (
                <p id={`${inputId}-error`} role="alert" className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>
            )}

            <div role="status">
                {file && (
                    <div className="mt-3 flex items-center gap-3 rounded-lg bg-zinc-50 pl-3 dark:bg-white/5">
                        <FileText aria-hidden="true" className="size-5 shrink-0 text-brand-primary-strong dark:text-indigo-300" />
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium text-zinc-800 dark:text-zinc-100" title={file.name}>{file.name}</p>
                            <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">{formatFileSize(file.size)}</p>
                        </div>
                        <Button variant="ghost" size="sm" className="min-h-11 min-w-11 shrink-0" aria-label="Remove selected CV" onClick={clearFile}>
                            <X aria-hidden="true" className="size-4" />
                        </Button>
                    </div>
                )}
            </div>
        </CvFormSection>
    );
}
