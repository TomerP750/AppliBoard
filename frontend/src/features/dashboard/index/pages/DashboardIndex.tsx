import { Activity, Briefcase, CalendarDays, MessageSquareReply } from "lucide-react";
import { useAuth } from "../../../authentication/contexts/AuthContext";
import { ActivitySection } from "../components/ActivitySection";
import { DashboardGreeting } from "../components/DashboardGreeting";
import { FollowUpList } from "../components/FollowUpList";
import { StatTile } from "../components/StatTile";
import { previewDashboardStats, previewFollowUpApplications, previewWeeklySentByDay } from "../utils/dashboardPreviewData";


export default function DashboardIndex() {

    const { user } = useAuth();

    // Sample values until the dashboard is wired to the API.
    const stats = previewDashboardStats;
    const followUpApplications = previewFollowUpApplications;

    return (
        <section className="min-h-screen bg-zinc-50 p-6 pb-24 md:pb-6 dark:bg-dark-background">
            <div className="mx-auto flex max-w-7xl flex-col gap-6">

                <DashboardGreeting
                    firstName={user?.firstName}
                    sentThisWeekCount={stats.sentThisWeek}
                    followUpCount={followUpApplications.length}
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
                        <FollowUpList applications={followUpApplications} />
                    </div>
                    <ActivitySection />
                </div>

            </div>
        </section>
    )
}
