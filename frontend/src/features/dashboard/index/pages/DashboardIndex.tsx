import { BarChart3, FileText, Settings, Sparkles } from "lucide-react";
import { DashboardHeader } from "../../layout/dashboard_header/DashboardHeader";
import { ActionButton } from "../components/ActionButton";
import { useAuth } from "../../../authentication/contexts/AuthContext";
import { ActivitySection } from "../components/ActivitySection";


export default function DashboardIndex() {

    const { user } = useAuth();

    return (
        <section className="min-h-screen p-6 pb-24 md:pb-6 bg-gray-100 dark:bg-dark-background">

            <DashboardHeader title={`Welcome ${user?.firstName} ${user?.lastName}`} Icon={Sparkles} />

            <div className="py-10">
                <h2 className="mb-4 text-base font-semibold text-zinc-900 dark:text-white">Quick Actions</h2>
                <div className="grid w-full max-w-7xl grid-cols-1 gap-4 pb-8 sm:grid-cols-2 lg:grid-cols-3">

                    <ActionButton
                        color="indigo"
                        title="Applications"
                        description="View and manage your applications"
                        Icon={FileText}
                        to="/dashboard/applications"
                    />

                    <ActionButton
                        color="emerald"
                        title="Analytics"
                        description="See how your search is going"
                        Icon={BarChart3}
                        to="/dashboard/analytics"
                    />

                    <ActionButton
                        color="sky"
                        title="Settings"
                        description="Update your profile and preferences"
                        Icon={Settings}
                        to="/dashboard/settings"
                    />

                </div>

                <ActivitySection />
            </div>

        </section>
    )
}