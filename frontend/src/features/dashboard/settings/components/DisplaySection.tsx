import { MonitorIcon } from "lucide-react";
import { useTheme, type Theme } from "../../../../shared/context/ThemeContext";

export function DisplaySection() {

    const { theme, setTheme } = useTheme();

    return (
        <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm dark:border-white/10 dark:bg-dark-surface sm:p-6">
            <h2 className="inline-flex items-center gap-2 text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                <MonitorIcon className="h-5 w-5" />
                <span>Display</span>
            </h2>
            <div className="mt-4 flex flex-col gap-4">
                <div className="flex flex-col sm:flex-row sm:items-center gap-5">
                    <span className="text-sm font-medium text-zinc-700 dark:text-zinc-200">
                        Theme
                    </span>
                    <select
                        value={theme}
                        onChange={(event) => setTheme(event.target.value as Theme)}
                        className="cursor-pointer appearance-none rounded-lg border border-field-border bg-field px-5 py-2 text-sm text-field-foreground outline-none transition-colors focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/40"
                    >
                        <option value="light">Light</option>
                        <option value="dark">Dark</option>

                    </select>
                </div>
            </div>
        </section>
    )
}