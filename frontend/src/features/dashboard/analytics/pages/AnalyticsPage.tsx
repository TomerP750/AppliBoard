import { RotateCcw } from "lucide-react";
import { Button } from "../../../../shared/ui/Button";
import { LoadingPage } from "../../../../shared/ui/LoadingPage";
import { ActivityChart } from "../components/ActivityChart";
import { StatusBreakdown } from "../components/StatusBreakdown";
import { useAnalytics } from "../hooks/useAnalytics";


export default function AnalyticsPage() {

    const { data: analytics, isLoading, isFetching, refetch } = useAnalytics();

    if (isLoading) {
        return (
            <section className="min-h-screen bg-white dark:bg-dark-background">
                <LoadingPage fullScreen={false} message="Loading analytics..." className="min-h-screen" />
            </section>
        );
    }

    // Not isError: a failed background refresh keeps showing the numbers already loaded.
    if (!analytics) {
        return (
            <section className="flex min-h-screen items-center justify-center bg-white p-6 dark:bg-dark-background">
                <div role="alert" className="flex max-w-sm flex-col items-center gap-3 text-center">
                    <p className="text-base font-semibold text-zinc-900 dark:text-white">Couldn't load your analytics</p>
                    <p className="text-sm text-zinc-600 dark:text-zinc-400">Check your connection and try again.</p>
                    <Button
                        variant="secondary"
                        size="sm"
                        loading={isFetching}
                        leftIcon={<RotateCcw size={14} aria-hidden="true" />}
                        onClick={() => refetch()}
                    >
                        Try again
                    </Button>
                </div>
            </section>
        );
    }

    return (
        <section className="min-h-screen bg-white px-6 py-8 pb-24 md:px-10 md:pb-10 dark:bg-dark-background">
            <div className="mx-auto flex max-w-7xl flex-col gap-12">
                <h1 className="text-3xl font-bold tracking-tight text-zinc-950 dark:text-white">Analytics</h1>

                <StatusBreakdown countByStatus={analytics.countByStatus} />

                <ActivityChart />
            </div>
        </section>
    )
}
