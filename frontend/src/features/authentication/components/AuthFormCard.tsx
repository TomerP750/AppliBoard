import type { FormEventHandler, ReactNode } from "react";
import { Link } from "react-router-dom";
import { Button } from "../../../shared/ui/Button";

type AuthSwitchLink = {
    prompt: string;
    linkTo: string;
    linkLabel: string;
};

type AuthSubmit = {
    label: string;
    isPending: boolean;
};

type AuthFormCardProps = {
    title: string;
    subtitle: string;
    onSubmit: FormEventHandler<HTMLFormElement>;
    submit: AuthSubmit;
    switchLink: AuthSwitchLink;
    children: ReactNode;
};

export function AuthFormCard({ title, subtitle, onSubmit, submit, switchLink, children }: AuthFormCardProps) {
    return (
        <section>
            <header className="border-b-2 border-zinc-900 pb-4 dark:border-zinc-300">
                <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">
                    {title}
                </h1>
                <p className="mt-1.5 text-zinc-600 dark:text-zinc-400">
                    {subtitle}
                </p>
            </header>

            {/* noValidate: the browser's own pop-ups would hide our messages next to the fields. */}
            <form onSubmit={onSubmit} noValidate className="mt-6 space-y-5">
                {children}

                <Button
                    type="submit"
                    loading={submit.isPending}
                    disabled={submit.isPending}
                    className="mt-3 min-h-12 w-full cursor-pointer rounded-none! font-semibold"
                >
                    {submit.label}
                </Button>
            </form>

            <p className="mt-6 text-sm text-zinc-600 dark:text-zinc-400">
                {switchLink.prompt}{" "}
                <Link
                    to={switchLink.linkTo}
                    className="inline-flex min-h-11 items-center px-1 font-semibold text-brand-primary-strong underline underline-offset-4 hover:no-underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary dark:text-brand-secondary"
                >
                    {switchLink.linkLabel}
                </Link>
            </p>
        </section>
    );
}
