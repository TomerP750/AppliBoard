/** "2026-11-29" as a local date. new Date("2026-11-29") would be UTC midnight and can show the day before. */
export function parseLocalDate(isoDate: string) {
    const [year, month, day] = isoDate.split("-").map(Number);
    return new Date(year, month - 1, day);
}
