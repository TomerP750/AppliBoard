import { useId, type ReactNode } from "react";

type SettingsSectionProps = {
    title: string;
    description: string;
    children: ReactNode;
};

export function SettingsSection({ title, description, children }: SettingsSectionProps) {
    const titleId = useId();

    return (
        <section aria-labelledby={titleId} className="grid gap-5 py-10 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-12">
            <div>
                <h2 id={titleId} className="text-lg font-bold tracking-tight text-zinc-950 dark:text-white">
                    {title}
                </h2>
                <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                    {description}
                </p>
            </div>

            <div className="min-w-0 max-w-xl">{children}</div>
        </section>
    );
}
