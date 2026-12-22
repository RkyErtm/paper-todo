import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { FilterType, RemovedBatch, TodoInitialState, TodoType } from "../types/Types";
import { matchesDay, toISODate } from "../utils/date";

const getTodosFromStorage = (): TodoType[] => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
}

const initialState: TodoInitialState = {
    todos: getTodosFromStorage(),
    filter: 'all',
    // The page opens on today; "show all" clears it.
    selectedDate: toISODate(new Date()),
    removed: []
}

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        createTodo: (state: TodoInitialState, action: PayloadAction<TodoType>) => {
            state.todos = [...state.todos, action.payload]
        },
        createTodos: (state: TodoInitialState, action: PayloadAction<TodoType[]>) => {
            state.todos = [...state.todos, ...action.payload]
        },
        removeTodoById: (state: TodoInitialState, action: PayloadAction<string>) => {
            const index = state.todos.findIndex((todo) => todo.id === action.payload);
            if (index === -1) return;
            state.removed.push([{ todo: state.todos[index], index }]);
            state.todos.splice(index, 1);
        },
        // Erases the tasks of the picked day, or every task when no day is picked.
        clearTodos: (state: TodoInitialState, action: PayloadAction<string | null>) => {
            const batch: RemovedBatch = [];
            state.todos.forEach((todo, index) => {
                if (matchesDay(todo, action.payload)) batch.push({ todo, index });
            });
            if (batch.length === 0) return;
            state.removed.push(batch);
            state.todos = state.todos.filter((todo) => !matchesDay(todo, action.payload));
        },
        undoRemove: (state: TodoInitialState) => {
            // Newest batch first; inside a batch, lowest position first, so the old order comes back.
            while (state.removed.length > 0) {
                const batch = state.removed.pop()!;
                batch.forEach(({ todo, index }) => state.todos.splice(index, 0, todo));
            }
        },
        dismissUndo: (state: TodoInitialState) => {
            state.removed = [];
        },
        updateTodo: (state: TodoInitialState, action: PayloadAction<{ id: string; content: string; date?: string }>) => {
            const todo = state.todos.find((todo) => todo.id === action.payload.id);
            if (todo) {
                todo.content = action.payload.content;
                if (action.payload.date !== undefined) {
                    todo.date = action.payload.date;
                }
            }
        },
        toggleTodo: (state: TodoInitialState, action: PayloadAction<string>) => {
            const todo = state.todos.find((todo) => todo.id === action.payload);
            if (todo) {
                todo.done = !todo.done;
            }
        },
        addPomodoro: (state: TodoInitialState, action: PayloadAction<string>) => {
            const todo = state.todos.find((todo) => todo.id === action.payload);
            if (todo) {
                todo.pomodoros = (todo.pomodoros ?? 0) + 1;
            }
        },
        setFocusMinutes: (state: TodoInitialState, action: PayloadAction<{ id: string; minutes: number }>) => {
            const todo = state.todos.find((todo) => todo.id === action.payload.id);
            if (todo) {
                todo.focusMinutes = action.payload.minutes;
            }
        },
        setFilter: (state: TodoInitialState, action: PayloadAction<FilterType>) => {
            state.filter = action.payload;
        },
        setSelectedDate: (state: TodoInitialState, action: PayloadAction<string | null>) => {
            state.selectedDate = action.payload;
        }
    }
})

export const { createTodo, createTodos, removeTodoById, clearTodos, undoRemove, dismissUndo, updateTodo, toggleTodo, addPomodoro, setFocusMinutes, setFilter, setSelectedDate } = todoSlice.actions;
export default todoSlice.reducer;
