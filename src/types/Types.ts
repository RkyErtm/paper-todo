
export type FilterType = "all" | "active" | "done";
export interface TodoInitialState {
    todos: TodoType[]
    filter: FilterType
}
export interface TodoType {
    id: string;
    content: string;
    done: boolean;
}
