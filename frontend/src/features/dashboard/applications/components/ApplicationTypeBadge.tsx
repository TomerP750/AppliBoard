import { MessageSquareIcon, SendIcon, UsersIcon, type LucideIcon } from "lucide-react";
import { ApplicationType, applicationTypeLabels } from "../models/ApplicationType";

type ApplicationTypeBadgeProps = {
    applicationType: ApplicationType;
};

const applicationTypeIcons: Record<ApplicationType, LucideIcon> = {
    [ApplicationType.REGULAR]: SendIcon,
    [ApplicationType.REFERRAL]: UsersIcon,
    [ApplicationType.HR_OUTREACH]: MessageSquareIcon,
};

// Neutral on purpose: the status pill next to it owns the card's color, so the type is told apart by icon and label.
export function ApplicationTypeBadge({ applicationType }: ApplicationTypeBadgeProps) {
    const ApplicationTypeIcon = applicationTypeIcons[applicationType];

    return (
        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-zinc-100 px-2 py-0.5 text-xs font-medium text-zinc-700 ring-1 ring-inset ring-zinc-500/20 dark:bg-white/5 dark:text-zinc-300 dark:ring-white/10">
            <ApplicationTypeIcon size={12} aria-hidden="true" className="shrink-0" />
            {applicationTypeLabels[applicationType]}
        </span>
    );
}
