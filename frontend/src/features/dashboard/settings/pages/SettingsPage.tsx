import { ChangePasswordForm } from "../components/ChangePasswordForm";
import { DeleteAccount } from "../components/DeleteAccount";
import { DisplaySection } from "../components/DisplaySection";
import { PersonalDetailsForm } from "../components/PersonalDetailsForm";

export default function SettingsPage() {
    return (
        <section className="min-h-screen bg-white px-6 py-8 pb-24 md:px-10 md:pb-10 dark:bg-dark-background">
            <div className="mx-auto max-w-7xl">
                <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">Settings</h1>

                <div className="mt-6 max-w-5xl divide-y divide-zinc-200 border-t-2 border-zinc-900 dark:divide-white/10 dark:border-zinc-300">
                    <DisplaySection />
                    <PersonalDetailsForm />
                    <ChangePasswordForm />
                    <DeleteAccount />
                </div>
            </div>
        </section>
    );
}
