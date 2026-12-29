import {
    BriefcaseIcon,
    Building2Icon,
    CalendarIcon,
    ChartNoAxesColumnIncreasingIcon,
    MapPinIcon,
    Settings2Icon,
    type LucideIcon,
} from "lucide-react";
import type { JobApplicationDto } from "../models/JobApplicationDto";
import { ApplicationCard } from "./ApplicationCard";

type ApplicationsTableProps = {
    applications: JobApplicationDto[];
};

type TableColumn = {
    label: string;
    Icon: LucideIcon;
    className?: string;
};

const COLUMNS: TableColumn[] = [
    { label: "Company", Icon: Building2Icon },
    { label: "Role", Icon: BriefcaseIcon, className: "hidden w-32 xl:table-cell" },
    { label: "Stage", Icon: ChartNoAxesColumnIncreasingIcon, className: "hidden w-52 sm:table-cell" },
    { label: "Location", Icon: MapPinIcon, className: "hidden w-32 xl:table-cell" },
    { label: "Applied", Icon: CalendarIcon, className: "hidden w-32 xl:table-cell" },
    // Fits two 44px buttons side by side, or all four from lg. pl-0 leaves room for the icon next to the label.
    { label: "Actions", Icon: Settings2Icon, className: "w-22 pl-0 lg:w-44 [&>span]:justify-end" },
];

// Sticky, with a background, so the rows scroll under the header.
const headerCellClassName =
    "sticky top-0 z-10 border-b border-zinc-300 bg-white px-3 py-2.5 text-xs font-medium text-zinc-600 dark:border-white/20 dark:bg-dark-background dark:text-zinc-400";

export function ApplicationsTable({ applications }: ApplicationsTableProps) {
    return (
        // Separate borders, because collapsed ones don't stay with a sticky header.
        <table aria-label="Applications" className="w-full table-fixed border-separate border-spacing-0 text-left text-sm">
            <thead>
                <tr>
                    {COLUMNS.map(({ label, Icon, className = "" }) => (
                        <th key={label} scope="col" className={`${headerCellClassName} ${className}`}>
                            <span className="flex items-center gap-1.5">
                                <Icon size={14} aria-hidden="true" className="shrink-0" />
                                {label}
                            </span>
                        </th>
                    ))}
                </tr>
            </thead>
            <tbody>
                {applications.map((application) => (
                    <ApplicationCard key={application.id} application={application} />
                ))}
            </tbody>
        </table>
    );
}
