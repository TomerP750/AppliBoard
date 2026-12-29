/**
 * Wide steps that climb like the application bars, for brand-ink sections. They overlap, so the background gets
 * lighter with each step. The parent needs "relative isolate", so the steps stay above its own color.
 */
export function BackgroundSteps() {
    return (
        <div aria-hidden="true" className="absolute inset-0 -z-10">
            <div className="absolute bottom-0 left-[28%] right-0 h-[42%] bg-brand-primary/15" />
            <div className="absolute bottom-0 left-[54%] right-0 h-[72%] bg-brand-primary/15" />
            <div className="absolute bottom-0 left-[76%] right-0 h-full bg-brand-primary/15" />
        </div>
    );
}
