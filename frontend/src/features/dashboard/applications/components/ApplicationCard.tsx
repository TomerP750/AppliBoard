import { NotepadText, PencilIcon, Trash2Icon } from "lucide-react";
import { useState } from "react";
import { Button } from "../../../../shared/ui/Button";
import { timeAgo } from "../../../../shared/util/timeAgo";
import { toTitleCase } from "../../../../shared/util/toTitleCase";
import { ApplicationType, applicationTypeLabels } from "../models/ApplicationType";
import type { JobApplicationDto } from "../models/JobApplicationDto";
import { ApplicationStage } from "./ApplicationStage";
import { DeleteModal } from "./crud_modals/DeleteModal";
import { UpdateModal } from "./crud_modals/UpdateModal";
import { FavoriteButton } from "./FavoriteButton";
import { NoteModal } from "./NoteModal";

type ApplicationCardProps = {
    application: JobApplicationDto;
};

const cellBorderClassName = "border-b border-zinc-200 py-2 align-middle dark:border-white/10";
const cellClassName = `${cellBorderClassName} px-3`;

const detailClassName = "text-zinc-700 dark:text-zinc-300";

const iconActionClassName =
    "inline-flex size-11 cursor-pointer items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-primary";

const neutralIconActionClassName =
    `${iconActionClassName} text-zinc-500 hover:bg-zinc-200/60 hover:text-zinc-800 dark:text-zinc-400 dark:hover:bg-white/10 dark:hover:text-zinc-100`;

/** One application as a row of ApplicationsTable. Its column widths and breakpoints must match the table's header. */
export function ApplicationCard({ application }: ApplicationCardProps) {

    const [deleteModalOpen, setDeleteModalOpen] = useState<boolean>(false);
    const [updateModalOpen, setUpdateModalOpen] = useState<boolean>(false);
    const [noteModalOpen, setNoteModalOpen] = useState<boolean>(false);

    const formattedAppliedDate = new Date(application.appliedAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
    });

    const position = toTitleCase(application.position);
    const appliedDate = <time dateTime={application.appliedAt}>{formattedAppliedDate}</time>;

    const stage = (
        <>
            <ApplicationStage status={application.status} />
            {application.isStale && (
                <span className="mt-0.5 block text-xs font-semibold text-amber-700 dark:text-amber-300">
                    Follow up, updated {timeAgo(application.updatedAt)}
                </span>
            )}
        </>
    );

    return (
        <tr className="transition-colors hover:bg-zinc-50 dark:hover:bg-white/5">
            <th scope="row" className={`${cellClassName} text-left font-normal`}>
                <span title={application.name} className="block truncate font-semibold text-zinc-950 dark:text-white">
                    {application.name}
                </span>
                {/* Regular is the default, so only the other types are worth a line. */}
                {application.applicationType !== ApplicationType.REGULAR && (
                    <span className="block truncate text-xs text-zinc-600 dark:text-zinc-400">
                        {applicationTypeLabels[application.applicationType]}
                    </span>
                )}

                {/* The columns that don't fit on narrower screens move under the company name. */}
                <span className="block truncate text-zinc-600 xl:hidden dark:text-zinc-400">
                    {application.city ? `${position}, ${application.city}` : position}
                </span>
                <span className="block truncate text-zinc-600 xl:hidden dark:text-zinc-400">Applied {appliedDate}</span>
                <span className="mt-1.5 block sm:hidden">{stage}</span>
            </th>

            <td className={`${cellClassName} ${detailClassName} hidden truncate xl:table-cell`}>{position}</td>

            <td className={`${cellClassName} hidden sm:table-cell`}>{stage}</td>

            <td title={application.city} className={`${cellClassName} ${detailClassName} hidden truncate xl:table-cell`}>
                {application.city || "—"}
            </td>

            <td className={`${cellClassName} ${detailClassName} hidden tabular-nums xl:table-cell`}>{appliedDate}</td>

            {/* No side padding: the buttons need the column's full width. */}
            <td className={cellBorderClassName}>
                <div className="flex flex-wrap justify-end">
                    {application.note && (
                        <Button
                            variant="headless"
                            onClick={() => setNoteModalOpen(true)}
                            leftIcon={<NotepadText size={18} aria-hidden="true" />}
                            aria-label={`View note for ${application.name}`}
                            title="View note"
                            className={neutralIconActionClassName}
                        />
                    )}
                    <FavoriteButton
                        applicationId={application.id}
                        isFavorite={application.isFavorite}
                        className={iconActionClassName}
                    />
                    <Button
                        variant="headless"
                        onClick={() => setUpdateModalOpen(true)}
                        leftIcon={<PencilIcon size={18} aria-hidden="true" />}
                        aria-label={`Edit ${application.name}`}
                        title="Edit"
                        className={neutralIconActionClassName}
                    />
                    <Button
                        variant="headless"
                        onClick={() => setDeleteModalOpen(true)}
                        leftIcon={<Trash2Icon size={18} aria-hidden="true" />}
                        aria-label={`Delete ${application.name}`}
                        title="Delete"
                        className={`${iconActionClassName} text-zinc-500 hover:bg-rose-50 hover:text-rose-600 dark:text-zinc-400 dark:hover:bg-rose-400/10 dark:hover:text-rose-300`}
                    />
                </div>

                <DeleteModal
                    applicationId={application.id}
                    applicationName={application.name}
                    isOpen={deleteModalOpen}
                    onClose={() => setDeleteModalOpen(false)}
                />

                <UpdateModal
                    application={application}
                    isOpen={updateModalOpen}
                    onClose={() => setUpdateModalOpen(false)}
                />

                <NoteModal
                    title={`${application.name} Note`}
                    note={application.note}
                    isOpen={noteModalOpen}
                    onClose={() => setNoteModalOpen(false)}
                />
            </td>
        </tr>
    )
}
