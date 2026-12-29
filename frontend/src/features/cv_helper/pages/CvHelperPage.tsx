import { CvHelperIntro } from "../components/CvHelperIntro";
import { CvToolCard } from "../components/CvToolCard";

export default function CvHelperPage() {
    return (
        <section className="min-h-screen bg-white px-6 py-8 pb-24 md:px-10 md:pb-10 dark:bg-dark-background">
            <div className="mx-auto max-w-7xl">
                <CvHelperIntro />
                <nav
                    aria-label="CV tools"
                    className="grid divide-y divide-zinc-200 lg:grid-cols-2 lg:divide-x lg:divide-y-0 dark:divide-white/10"
                >
                    <CvToolCard
                        to="/dashboard/cv-helper/create"
                        tool="create"
                        title="Create a new CV"
                        description="Fill in four short steps: basics, skills, experience and projects."
                        action="Create a CV"
                    />
                    <CvToolCard
                        to="/dashboard/cv-helper/adjust"
                        tool="adjust"
                        title="Adjust your CV"
                        description="Upload your CV as a PDF and paste the job description."
                        action="Adjust my CV"
                    />
                </nav>
            </div>
        </section>
    );
}
