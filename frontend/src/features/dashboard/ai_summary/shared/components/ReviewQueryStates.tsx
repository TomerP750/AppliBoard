import { Loader2, RotateCcw } from "lucide-react";
import { Button } from "../../../../../shared/ui/Button";

const containerClasses = "flex flex-col items-center justify-center gap-3 px-5 py-20 text-center";

type ReviewLoadingProps = {
    label: string;
};

export function ReviewLoading({ label }: ReviewLoadingProps) {
    return (
        <div className={containerClasses} role="status">
            <Loader2 className="size-6 animate-spin text-brand-primary" aria-hidden="true" />
            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-300">{label}</p>
        </div>
    );
}

type ReviewLoadErrorProps = {
    message: string;
    onRetry: () => void;
};

export function ReviewLoadError({ message, onRetry }: ReviewLoadErrorProps) {
    return (
        <div className={containerClasses} role="alert">
            <p className="font-semibold text-zinc-900 dark:text-white">{message}</p>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Check your connection and try again.</p>
            <Button
                variant="secondary"
                leftIcon={<RotateCcw className="size-4" aria-hidden="true" />}
                onClick={onRetry}
                className="min-h-11 rounded-none!"
            >
                Try again
            </Button>
        </div>
    );
}
