import { useRef, useState, type KeyboardEvent } from 'react';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import '../css/TodoCreate.css';
import { createTodo } from '../redux/todoSlice';
import type { TodoType } from '../types/Types';
import EmptyTodoDialog from './EmptyTodoDialog';
import BulkCreate from './BulkCreate';
import { toISODate } from '../utils/date';

function TodoCreate() {
    const [newTodo, setNewTodo] = useState<string>('');
    // null means "follow the day selected in the weekly planner".
    const [pickedDate, setPickedDate] = useState<string | null>(null);
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
    const [isBulkOpen, setIsBulkOpen] = useState<boolean>(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const { selectedDate } = useAppSelector((state) => state.todo);
    const dispatch = useAppDispatch();

    // Order: what you picked in the field, then the day picked in the planner, then today.
    const date = pickedDate ?? selectedDate ?? toISODate(new Date());

    const handleCreateTodo = () => {
        if (newTodo.trim().length === 0) {
            setIsDialogOpen(true);
            return;
        }
        const payload: TodoType = {
            id: crypto.randomUUID(),
            content: newTodo.trim(),
            done: false,
            date
        }
        dispatch(createTodo(payload));
        setNewTodo('');
        setPickedDate(null);
    }

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleCreateTodo();
    }

    const closeDialog = () => {
        setIsDialogOpen(false);
        setNewTodo('');
    }

    return (
        <>
        <div className="todo-create">
            <span className="todo-create-mark">+</span>
            <input
                ref={inputRef}
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                onKeyDown={handleKeyDown}
                type="text"
                className="todo-create-input"
                placeholder="Write a new task..."
                aria-label="New task"
            />
            <input
                type="date"
                className="todo-date-input"
                value={date}
                onChange={(e) => setPickedDate(e.target.value)}
                aria-label="Day of the task"
            />
            <button
                onClick={handleCreateTodo}
                className="todo-create-button">Add</button>
            <button
                onClick={() => setIsBulkOpen(!isBulkOpen)}
                className="todo-bulk-toggle"
                aria-expanded={isBulkOpen}>list</button>

            <EmptyTodoDialog
                open={isDialogOpen}
                onClose={closeDialog}
                onExited={() => inputRef.current?.focus()}
            />
        </div>
        {isBulkOpen && (
            <BulkCreate date={date} onClose={() => { setIsBulkOpen(false); setPickedDate(null); }} />
        )}
        </>
    )
}

export default TodoCreate
