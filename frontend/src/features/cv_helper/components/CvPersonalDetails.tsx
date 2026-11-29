import { useId, useState } from "react";
import { Input } from "../../../shared/ui/Input";

export function CvPersonalDetails() {
    const titleId = useId();
    const [fullName, setFullName] = useState("");
    const [role, setRole] = useState("");

    return (
        <section aria-labelledby={titleId} className="min-w-0">
            <h3 id={titleId} className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Your details</h3>
            <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">Shown at the top of your CV.</p>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Input
                    label="Full name"
                    required
                    autoComplete="name"
                    maxLength={100}
                    value={fullName}
                    onChange={(event) => setFullName(event.target.value)}
                />
                <Input
                    label="Role"
                    required
                    autoComplete="organization-title"
                    maxLength={100}
                    value={role}
                    onChange={(event) => setRole(event.target.value)}
                />
            </div>
        </section>
    );
}
