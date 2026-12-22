const pad = (n: number) => String(n).padStart(2, '0');

/** Local date as `YYYY-MM-DD` (not UTC, so the day never shifts). */
export const toISODate = (date: Date): string =>
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

/** The 7 days (Monday to Sunday) of the week, moved by `offset` weeks. */
export const getWeekDays = (offset: number = 0): Date[] => {
    const now = new Date();
    const sinceMonday = (now.getDay() + 6) % 7;
    return Array.from({ length: 7 }, (_, i) =>
        new Date(now.getFullYear(), now.getMonth(), now.getDate() - sinceMonday + offset * 7 + i)
    );
};

/** Short label for a stored date, for example `Mon 22`. */
export const formatDayChip = (iso: string): string => {
    const [year, month, day] = iso.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return `${date.toLocaleDateString('en-US', { weekday: 'short' })} ${day}`;
};

/** Does the task belong to the day picked in the planner? `null` means no day is picked. */
export const matchesDay = (todo: { date?: string }, selectedDate: string | null): boolean =>
    selectedDate === null || todo.date === selectedDate;

/** Long label for a stored date, for example `Monday, December 22`. */
export const formatDayLong = (iso: string): string => {
    const [year, month, day] = iso.split('-').map(Number);
    return new Date(year, month - 1, day).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
};

/** Human description of the picked day, or `null` when everything is shown. */
export const describeSelection = (selectedDate: string | null): string | null =>
    selectedDate === null ? null : formatDayLong(selectedDate);
