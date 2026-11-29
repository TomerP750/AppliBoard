import { BellOff } from "lucide-react";

export default function NotificationsPage() {
    return (
        <section className="min-h-screen bg-zinc-50 p-6 pb-28 md:pb-6 dark:bg-dark-background">
            <div className="mx-auto flex max-w-3xl flex-col gap-6">

                <div>
                    <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-white">
                        Notifications
                    </h1>
                    <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                        Reminders about applications that need a follow-up, and other updates on your search.
                    </p>
                </div>

                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-white dark:border-white/10 dark:bg-dark-surface">
                    <div className="border-b border-zinc-200 px-5 py-4 dark:border-white/10">
                        <h2 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">All notifications</h2>
                    </div>

                    <div className="flex flex-col items-center px-6 py-16 text-center">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 dark:bg-white/5 dark:text-zinc-400">
                            <BellOff size={22} aria-hidden="true" />
                        </span>
                        <h3 className="mt-4 text-base font-semibold text-zinc-900 dark:text-zinc-50">
                            You're all caught up
                        </h3>
                        <p className="mt-1 max-w-sm text-sm leading-6 text-zinc-500 dark:text-zinc-400">
                            When an application goes a while without an update, a reminder will show up here.
                        </p>
                    </div>
                </div>

            </div>
        </section>
    );
}
