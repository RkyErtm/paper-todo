
export type FilterType = "all" | "active" | "done";
/** Tasks erased together, with the position each one had, so they can be put back. */
export type RemovedBatch = { todo: TodoType; index: number }[];
export interface TodoInitialState {
    todos: TodoType[]
    filter: FilterType
    /** The picked day as `YYYY-MM-DD`, or `null` to show everything. */
    selectedDate: string | null
    /** Stack of erased batches that "undo" can restore. Not saved to storage. */
    removed: RemovedBatch[]
}
export interface TodoType {
    id: string;
    content: string;
    done: boolean;
    /** Planned day as a local `YYYY-MM-DD` string. Empty means "no day". */
    date?: string;
    /** Number of finished focus sessions. */
    pomodoros?: number;
    /** Focus length in minutes the user typed for this task (default 25). */
    focusMinutes?: number;
}
