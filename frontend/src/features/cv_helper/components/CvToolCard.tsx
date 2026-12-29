import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

type CvTool = "create" | "adjust";
type SketchLine = "text" | "petrol" | "empty";

const LINE_WIDTH_CLASS_NAMES = ["w-1/2", "w-1/3", "w-full", "w-11/12", "w-full", "w-3/4", "w-full", "w-5/6"];

const LINE_CLASS_NAMES: Record<SketchLine, string> = {
    text: "bg-zinc-300 dark:bg-white/25",
    petrol: "bg-brand-primary",
    empty: "border border-dashed border-zinc-300 dark:border-white/25",
};

// Create: a new page with its first lines filled in. Adjust: a full page with some lines changed.
const SKETCH_LINES: Record<CvTool, SketchLine[]> = {
    create: ["petrol", "petrol", "petrol", "empty", "empty", "empty", "empty", "empty"],
    adjust: ["text", "text", "text", "petrol", "text", "petrol", "text", "text"],
};

function CvPageSketch({ tool }: { tool: CvTool }) {
    return (
        <div aria-hidden="true" className="flex h-56 items-end justify-center overflow-hidden bg-brand-primary/10 dark:bg-brand-primary/15">
            <div className="flex h-48 w-40 flex-col gap-3 border border-b-0 border-zinc-300 bg-white p-5 dark:border-white/20 dark:bg-dark-surface">
                {SKETCH_LINES[tool].map((line, index) => (
                    <span key={index} className={`h-2 shrink-0 ${LINE_WIDTH_CLASS_NAMES[index]} ${LINE_CLASS_NAMES[line]}`} />
                ))}
            </div>
        </div>
    );
}

type CvToolCardProps = {
    to: string;
    tool: CvTool;
    title: string;
    description: string;
    action: string;
};

export function CvToolCard({ to, tool, title, description, action }: CvToolCardProps) {
    return (
        <Link
            to={to}
            className="group flex min-w-0 flex-col py-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary lg:first:pr-10 lg:last:pl-10"
        >
            <CvPageSketch tool={tool} />
            <h2 className="mt-6 text-xl font-bold tracking-tight text-zinc-950 dark:text-white">{title}</h2>
            <p className="mt-1.5 leading-7 text-zinc-600 dark:text-zinc-400">{description}</p>
            <span className="mt-5 inline-flex min-h-11 items-center gap-2 self-start bg-brand-primary-strong px-5 text-sm font-semibold text-white transition-colors group-hover:bg-brand-primary-strong/90">
                {action}
                <ArrowRight aria-hidden="true" className="size-4" />
            </span>
        </Link>
    );
}
