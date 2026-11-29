import { Briefcase, RotateCcw } from "lucide-react";
import { Button } from "../../../../shared/ui/Button";
import { LoadingPage } from "../../../../shared/ui/LoadingPage";
import { StatCard } from "../components/StatCard";
import { ActivityChart } from "../components/ActivityChart";
import { Status } from "../../applications/models/Status";
import { useQuery } from "@tanstack/react-query";
import analyticsService from "../api/analyticsService";
import type { AnalyticsDto } from "../models/AnalyticsDto";
import { toTitleCase } from "../../../../shared/util/toTitleCase";
import { getIconByStatus } from "../utils/getIconByStatus";
import { getColorByStatus } from "../utils/getColorByStatus";


export default function AnalyticsPage() {

    const { data: analytics, isLoading, isError, isFetching, refetch } = useQuery({
        queryKey: ["analytics"],
        queryFn: () => analyticsService.getAnalytics()
    });

    if (isLoading) {
        return (
            <section className="min-h-screen bg-zinc-100 dark:bg-dark-background">
                <LoadingPage fullScreen={false} message="Loading analytics..." className="min-h-screen" />
            </section>
        );
    }

    if (isError || !analytics) {
        return (
            <section className="flex min-h-screen items-center justify-center bg-zinc-100 p-6 dark:bg-dark-background">
                <div role="alert" className="flex max-w-sm flex-col items-center gap-3 text-center">
                    <p className="text-base font-semibold text-zinc-900 dark:text-white">Couldn't load your analytics</p>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400">Check your connection and try again.</p>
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

    const { totalApplicationsSent, countByStatus }: AnalyticsDto = analytics;

    return (
        <section className="min-h-screen p-6 pb-24 md:pb-6 bg-zinc-100 dark:bg-dark-background">

            <section className="max-w-8xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">

                <StatCard title="Applications" value={totalApplicationsSent} color="blue" icon={Briefcase} /> 
            
                {Object.entries(countByStatus).map(([status, count]) => (
                    <StatCard
                        key={status}
                        title={toTitleCase(status)}
                        value={count}
                        color={getColorByStatus(status as Status)}
                        icon={getIconByStatus(status as Status)}
                    />
                ))}

            </section>

            <section className="max-w-8xl mt-4 w-full lg:mt-6">
                <ActivityChart />
            </section>


        </section>
    )
}


