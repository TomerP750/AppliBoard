import { useEffect, useId } from "react";
import { ClockAlertIcon, SlidersHorizontal, StarIcon, type LucideIcon } from "lucide-react";
import { Button } from "../../../../shared/ui/Button";
import { SegmentedControl, type SegmentedOption } from "../../../../shared/ui/SegmentedControl";
import { Switch } from "../../../../shared/ui/Switch";
import { toTitleCase } from "../../../../shared/util/toTitleCase";
import type { ApplicationsSort } from "../api/jobApplicationService";
import { useStatusCounts } from "../hooks/useStatusCounts";
import { ApplicationType, applicationTypeLabels } from "../models/ApplicationType";
import { Position } from "../models/Position";
import { Status } from "../models/Status";

// Same hues as the status pills on the application cards.
const statusDotClassNames: Record<Status, string> = {
    [Status.PENDING]: "bg-amber-500",
    [Status.IN_PROGRESS]: "bg-sky-500",
    [Status.INTERVIEW_SCHEDULED]: "bg-indigo-500",
    [Status.ACCEPTED]: "bg-emerald-500",
    [Status.REJECTED]: "bg-rose-500",
};

const sortOptions: SegmentedOption<ApplicationsSort>[] = [
    { value: "newest", label: "Newest" },
    { value: "oldest", label: "Oldest" },
    { value: "least-recently-updated", label: "Idle longest" },
];

const sectionLabelClassName = "mb-2 text-xs font-medium text-zinc-500 dark:text-zinc-400";

function getChipClassName(isSelected: boolean) {
    const base = "inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40";

    return isSelected
        ? `${base} border-brand-primary bg-brand-primary/10 text-brand-primary-strong dark:bg-brand-primary/15 dark:text-indigo-300`
        : `${base} border-zinc-200 text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 dark:border-white/10 dark:text-zinc-300 dark:hover:border-white/20 dark:hover:bg-white/5`;
}

type ToggleTone = "favorite" | "followUp";

const toggleToneClassNames: Record<ToggleTone, { iconTile: string; activeRow: string }> = {
    favorite: {
        iconTile: "bg-yellow-400/15 text-yellow-600 dark:text-yellow-300",
        activeRow: "border-yellow-500/40 bg-yellow-50 dark:border-yellow-400/30 dark:bg-yellow-400/10",
    },
    followUp: {
        iconTile: "bg-amber-500/10 text-amber-600 dark:bg-amber-400/10 dark:text-amber-300",
        activeRow: "border-amber-500/40 bg-amber-50 dark:border-amber-400/30 dark:bg-amber-400/10",
    },
};

type ToggleFilterRowProps = {
    Icon: LucideIcon;
    tone: ToggleTone;
    title: string;
    description: string;
    checked: boolean;
    onCheckedChange: (checked: boolean) => void;
};

function ToggleFilterRow({ Icon, tone, title, description, checked, onCheckedChange }: ToggleFilterRowProps) {
    const titleId = useId();
    const { iconTile, activeRow } = toggleToneClassNames[tone];

    return (
        <div className={`flex items-center gap-3 rounded-lg border px-3 py-2.5 transition-colors ${checked ? activeRow : "border-zinc-200 dark:border-white/10"}`}>
            <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${iconTile}`}>
                <Icon size={16} aria-hidden="true" className={tone === "favorite" && checked ? "fill-current" : ""} />
            </span>
            <span className="min-w-0 flex-1">
                <span id={titleId} className="block text-sm font-medium text-zinc-900 dark:text-zinc-100">{title}</span>
                <span className="block text-xs text-zinc-500 dark:text-zinc-400">{description}</span>
            </span>
            <Switch checked={checked} onCheckedChange={onCheckedChange} aria-labelledby={titleId} />
        </div>
    );
}

interface FilterMenuProps {
    showFavoritesOnly: boolean;
    showStaleOnly: boolean;
    selectedStatuses: Status[];
    selectedPositions: Position[];
    selectedApplicationTypes: ApplicationType[];
    selectedSort: ApplicationsSort;
    activeFilterCount: number;
    /** Undefined while the filtered list is loading. */
    resultCount?: number;
    onShowFavoritesOnlyChange: (checked: boolean) => void;
    onShowStaleOnlyChange: (checked: boolean) => void;
    onToggleStatus: (status: Status) => void;
    onTogglePosition: (position: Position) => void;
    onToggleApplicationType: (applicationType: ApplicationType) => void;
    onSortChange: (sort: ApplicationsSort) => void;
    onResetFilters: () => void;
    onClose: () => void;
}

export function FilterMenu({
    showFavoritesOnly,
    showStaleOnly,
    selectedStatuses,
    selectedPositions,
    selectedApplicationTypes,
    selectedSort,
    activeFilterCount,
    resultCount,
    onShowFavoritesOnlyChange,
    onShowStaleOnlyChange,
    onToggleStatus,
    onTogglePosition,
    onToggleApplicationType,
    onSortChange,
    onResetFilters,
    onClose,
}: FilterMenuProps) {

    const { data: countByStatus } = useStatusCounts();

    // Escape closes the menu, like other popovers.
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };
        document.addEventListener("keydown", handleKeyDown);
        return () => document.removeEventListener("keydown", handleKeyDown);
    }, [onClose]);

    const resultLabel = resultCount === undefined
        ? "Show results"
        : `Show ${resultCount} ${resultCount === 1 ? "application" : "applications"}`;

    return (
        <div
            role="dialog"
            aria-label="Filter applications"
            className="w-96 max-w-[calc(100vw-2rem)] overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xl dark:border-white/10 dark:bg-dark-surface"
        >
            <header className="flex items-center justify-between gap-3 border-b border-zinc-200 px-4 py-3.5 dark:border-white/10">
                <div className="flex items-center gap-2">
                    <SlidersHorizontal size={17} aria-hidden="true" className="text-zinc-500 dark:text-zinc-400" />
                    <h2 className="text-[15px] font-semibold text-zinc-900 dark:text-white">Filters</h2>
                    {activeFilterCount > 0 && (
                        <span className="rounded-full bg-brand-primary/10 px-2 py-0.5 text-xs font-medium text-brand-primary-strong dark:bg-brand-primary/15 dark:text-indigo-300">
                            {activeFilterCount} active
                        </span>
                    )}
                </div>
                <button
                    type="button"
                    onClick={onResetFilters}
                    className="cursor-pointer rounded-sm bg-transparent text-sm font-medium text-brand-primary-strong underline-offset-2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40 dark:text-indigo-300"
                >
                    Clear all
                </button>
            </header>

            <div className="space-y-5 p-4">
                <div className="space-y-2">
                    <ToggleFilterRow
                        Icon={StarIcon}
                        tone="favorite"
                        title="Favorites only"
                        description="Your starred applications"
                        checked={showFavoritesOnly}
                        onCheckedChange={onShowFavoritesOnlyChange}
                    />
                    <ToggleFilterRow
                        Icon={ClockAlertIcon}
                        tone="followUp"
                        title="Needs follow-up"
                        description="No update in 14+ days"
                        checked={showStaleOnly}
                        onCheckedChange={onShowStaleOnlyChange}
                    />
                </div>

                <div>
                    <p className={sectionLabelClassName}>Status</p>
                    <div className="flex flex-wrap gap-2">
                        {Object.values(Status).map((status) => {
                            const isSelected = selectedStatuses.includes(status);
                            const count = countByStatus?.[status];

                            return (
                                <button
                                    key={status}
                                    type="button"
                                    aria-pressed={isSelected}
                                    className={getChipClassName(isSelected)}
                                    onClick={() => onToggleStatus(status)}
                                >
                                    <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${statusDotClassNames[status]}`} />
                                    {toTitleCase(status)}
                                    {count !== undefined && (
                                        <span className="tabular-nums text-zinc-500 dark:text-zinc-400">{count}</span>
                                    )}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div>
                    <p className={sectionLabelClassName}>Role</p>
                    <div className="flex flex-wrap gap-2">
                        {Object.values(Position).map((position) => {
                            const isSelected = selectedPositions.includes(position);

                            return (
                                <button
                                    key={position}
                                    type="button"
                                    aria-pressed={isSelected}
                                    className={getChipClassName(isSelected)}
                                    onClick={() => onTogglePosition(position)}
                                >
                                    {toTitleCase(position)}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div>
                    <p className={sectionLabelClassName}>Application type</p>
                    <div className="flex flex-wrap gap-2">
                        {Object.values(ApplicationType).map((applicationType) => {
                            const isSelected = selectedApplicationTypes.includes(applicationType);

                            return (
                                <button
                                    key={applicationType}
                                    type="button"
                                    aria-pressed={isSelected}
                                    className={getChipClassName(isSelected)}
                                    onClick={() => onToggleApplicationType(applicationType)}
                                >
                                    {applicationTypeLabels[applicationType]}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div>
                    <p className={sectionLabelClassName}>Sort by</p>
                    <SegmentedControl options={sortOptions} value={selectedSort} onChange={onSortChange} ariaLabel="Sort by" />
                </div>
            </div>

            <footer className="flex justify-end border-t border-zinc-200 bg-zinc-50 px-4 py-3 dark:border-white/10 dark:bg-white/5">
                <Button size="sm" onClick={onClose}>{resultLabel}</Button>
            </footer>
        </div>
    );
}
