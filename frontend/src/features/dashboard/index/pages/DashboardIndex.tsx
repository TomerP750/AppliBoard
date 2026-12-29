import { useState } from "react";
import { useAuth } from "../../../authentication/contexts/AuthContext";
import { useAnalytics } from "../../analytics/hooks/useAnalytics";
import { CreateModal } from "../../applications/components/crud_modals/CreateModal";
import { ActivitySection } from "../components/ActivitySection";
import { DashboardGreeting } from "../components/DashboardGreeting";
import { FollowUpList } from "../components/FollowUpList";
import { WeeklySentSection } from "../components/WeeklySentSection";


export default function DashboardIndex() {

    const { user } = useAuth();
    const { data: analytics, isError, refetch } = useAnalytics();
    const [addModalOpen, setAddModalOpen] = useState(false);

    return (
        <section className="min-h-screen bg-white pb-24 md:pb-0 dark:bg-dark-background">

            <DashboardGreeting
                firstName={user?.firstName}
                applicationCount={analytics?.totalApplicationsSent}
                isError={isError}
                onRetry={() => refetch()}
                onAddApplication={() => setAddModalOpen(true)}
            />

            <div className="px-6 py-10 md:px-10">
                <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-x-14 gap-y-12 lg:grid-cols-3">
                    <div className="flex min-w-0 flex-col gap-12 lg:col-span-2">
                        <FollowUpList hasNoApplications={analytics?.totalApplicationsSent === 0} />
                        <WeeklySentSection />
                    </div>
                    <ActivitySection />
                </div>
            </div>

            {/* Mounted only while open, so the form starts empty every time. */}
            {addModalOpen && <CreateModal isOpen onClose={() => setAddModalOpen(false)} />}

        </section>
    )
}
