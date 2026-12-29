import { NavLink, Outlet } from "react-router-dom";
import darkModeLogo from "../../../assets/appliboard-logo-dark-mode.svg";
import { BackgroundSteps } from "../../../shared/ui/BackgroundSteps";

const STAGES = [
    { label: "Pending", heightClassName: "h-1/4", barClassName: "bg-brand-primary" },
    { label: "In progress", heightClassName: "h-1/2", barClassName: "bg-brand-secondary" },
    { label: "Interview", heightClassName: "h-3/4", barClassName: "bg-white" },
    { label: "Accepted", heightClassName: "h-full", barClassName: "bg-emerald-400" },
];

export function AuthPanel() {
    return (
        <main className="flex min-h-svh flex-col bg-white lg:flex-row dark:bg-dark-background">

            {/* On small screens this is only a strip with the logo, so the form comes first. */}
            <div className="relative isolate flex shrink-0 flex-col bg-brand-ink px-6 py-5 text-white lg:sticky lg:top-0 lg:h-svh lg:w-[44%] lg:p-10">
                <BackgroundSteps />

                <NavLink
                    to="/"
                    className="inline-flex min-h-11 items-center self-start focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                    <img src={darkModeLogo} alt="AppliBoard" className="h-8 w-auto md:h-10" />
                </NavLink>

                <div className="mt-12 hidden min-h-0 flex-1 flex-col justify-between gap-10 lg:flex">
                    <p className="max-w-lg text-balance text-4xl font-bold leading-[1.1] xl:text-5xl">
                        See where every job application stands
                    </p>

                    <div className="flex max-h-80 min-h-0 flex-1 flex-col">
                        <div aria-hidden="true" className="flex min-h-0 flex-1 items-end gap-3">
                            {STAGES.map(({ label, heightClassName, barClassName }) => (
                                <span key={label} className={`flex-1 ${heightClassName} ${barClassName}`} />
                            ))}
                        </div>
                        <ul className="mt-3 flex gap-3 text-sm text-white/80">
                            {STAGES.map(({ label }) => (
                                <li key={label} className="flex-1">{label}</li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            <div className="flex flex-1 items-start justify-center px-6 py-10 sm:items-center">
                <div className="w-full max-w-md">
                    <Outlet />
                </div>
            </div>

        </main>
    )
}
