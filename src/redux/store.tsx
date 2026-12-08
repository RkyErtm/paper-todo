import { configureStore } from '@reduxjs/toolkit'
import todoReducer from './todoSlice';

export const store = configureStore({
    reducer: {
        todo: todoReducer
    }
})
store.subscribe(() => {
    localStorage.setItem('todos', JSON.stringify(store.getState().todo.todos));
});
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type AppStore = typeof store