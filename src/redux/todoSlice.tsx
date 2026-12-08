import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { FilterType, TodoInitialState, TodoType } from "../types/Types";

const getTodosFromStorage = (): TodoType[] => {
    const saved = localStorage.getItem('todos');
    return saved ? JSON.parse(saved) : [];
}

const initialState: TodoInitialState = {
    todos: getTodosFromStorage(),
    filter: 'all'
}

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        createTodo: (state: TodoInitialState, action: PayloadAction<TodoType>) => {
            state.todos = [...state.todos, action.payload]
        },
        removeTodoById: (state: TodoInitialState, action: PayloadAction<string>) => {
            state.todos = [...state.todos.filter((todo: TodoType) => todo.id !== action.payload)]
        },
        updateTodo: (state: TodoInitialState, action: PayloadAction<{ id: string; content: string }>) => {
            const todo = state.todos.find((todo) => todo.id === action.payload.id);
            if (todo) {
                todo.content = action.payload.content;
            }
        },
        toggleTodo: (state: TodoInitialState, action: PayloadAction<string>) => {
            const todo = state.todos.find((todo) => todo.id === action.payload);
            if (todo) {
                todo.done = !todo.done;
            }
        },
        setFilter: (state: TodoInitialState, action: PayloadAction<FilterType>) => {
            state.filter = action.payload;
        }
    }
})

export const { createTodo, removeTodoById, updateTodo, toggleTodo, setFilter } = todoSlice.actions;
export default todoSlice.reducer;