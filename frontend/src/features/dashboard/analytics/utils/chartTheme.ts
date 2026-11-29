import type { CSSProperties } from "react";

/**
 * Recharts styles that follow the light/dark theme through CSS variables from index.css,
 * because SVG and inline styles can't use Tailwind's dark: classes.
 */
export const chartTooltipStyle: CSSProperties = {
    background: "var(--field-background)",
    border: "1px solid var(--field-border)",
    borderRadius: 8,
    color: "var(--field-foreground)",
    fontSize: 13,
};

/** The highlight behind the hovered bar. */
export const chartCursorStyle = { fill: "var(--chart-grid)", opacity: 0.4 };

export const chartAxisTick = { fill: "currentColor", fontSize: 12 };
