import { NavLink, Outlet } from "react-router-dom";
import darkModeLogo from "../../../assets/appliboard-logo-dark-mode.svg";
import lightModeLogo from "../../../assets/appliboard-logo-light-mode.svg";
import { useTheme } from "../../../shared/context/ThemeContext";


export function AuthPanel() {

    const { theme } = useTheme();

    return (
        <main className="relative min-h-screen overflow-hidden bg-zinc-50 px-4 py-6 sm:px-6 lg:px-10 dark:bg-dark-background">

            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,color-mix(in_oklab,var(--color-brand-primary)_14%,transparent),transparent_40%),radial-gradient(circle_at_bottom_right,color-mix(in_oklab,var(--color-brand-secondary)_10%,transparent),transparent_40%)] dark:bg-[radial-gradient(circle_at_top_left,color-mix(in_oklab,var(--color-brand-primary)_22%,transparent),transparent_35%),radial-gradient(circle_at_bottom_right,color-mix(in_oklab,var(--color-brand-secondary)_14%,transparent),transparent_35%)]"
            />

            <div className="relative z-10">
                <NavLink
                    to="/"
                    className="inline-flex rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary/40"
                >
                    <img src={theme === "dark" ? darkModeLogo : lightModeLogo} alt="AppliBoard" className="h-8 w-auto md:h-10" />
                </NavLink>
            </div>

            <div className="relative z-10 mx-auto flex min-h-[calc(100vh-6rem)] w-full max-w-md items-center justify-center py-8">
                <div className="w-full">
                    <Outlet />
                </div>
            </div>

        </main>
    )

}
