/** Mirrors the backend DailyActivityDto. */
export interface DailyActivityDto {
    /** "YYYY-MM-DD" (Java LocalDate) in the user's time zone. */
    date: string;
    sent: number;
    /** Applications sent that day that are no longer pending. */
    responses: number;
}
