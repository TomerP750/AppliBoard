import { Activity, Briefcase, CalendarDays, MessageSquareReply } from "lucide-react";
import { useAuth } from "../../../authentication/contexts/AuthContext";
import { ActivitySection } from "../components/ActivitySection";
import { DashboardGreeting } from "../components/DashboardGreeting";
import { FollowUpList } from "../components/FollowUpList";
import { StatTile } from "../components/StatTile";
import { useFollowUpApplications } from "../hooks/useFollowUpApplications";
import { previewDashboardStats, previewWeeklySentByDay } from "../utils/dashboardPreviewData";


export default function DashboardIndex() {

    const { user } = useAuth();
    // Shares its cache with FollowUpList, so this doesn't send a second request.
    const { data: followUps } = useFollowUpApplications();

    // Sample values until the stats and week chart are wired to the analytics API.
    const stats = previewDashboardStats;

    return (
        <section className="min-h-screen bg-zinc-50 p-6 pb-24 md:pb-6 dark:bg-dark-background">
            <div className="mx-auto flex max-w-7xl flex-col gap-6">

                <DashboardGreeting
                    firstName={user?.firstName}
                    sentThisWeekCount={stats.sentThisWeek}
                    followUpCount={followUps?.totalCount}
                    sentByDay={previewWeeklySentByDay}
                />

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <StatTile accent="neutral" label="Total applications" value={String(stats.totalApplications)} Icon={Briefcase} />
                    <StatTile accent="indigo" label="Sent this week" value={String(stats.sentThisWeek)} Icon={CalendarDays} />
                    {/* Sky matches the In Progress status color on the application cards. */}
                    <StatTile accent="sky" label="In progress" value={String(stats.inProgress)} Icon={Activity} />
                    <StatTile
                        accent="emerald"
                        label="Response rate"
                        value={`${stats.responseRatePercent}%`}
                        Icon={MessageSquareReply}
                        progressPercent={stats.responseRatePercent}
                        hint="got a reply"
                    />
                </div>

                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">
                    <div className="lg:col-span-2">
                        <FollowUpList />
                    </div>
                    <ActivitySection />
                </div>

            </div>
        </section>
    )
}
