import { useRef, useState, type KeyboardEvent } from 'react';
import { useAppDispatch } from '../redux/hooks';
import '../css/TodoCreate.css';
import { createTodo } from '../redux/todoSlice';
import type { TodoType } from '../types/Types';
import EmptyTodoDialog from './EmptyTodoDialog';

function TodoCreate() {
    const [newTodo, setNewTodo] = useState<string>('');
    const [isDialogOpen, setIsDialogOpen] = useState<boolean>(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const dispatch = useAppDispatch();

    const handleCreateTodo = () => {
        if (newTodo.trim().length === 0) {
            setIsDialogOpen(true);
            return;
        }
        const payload: TodoType = {
            id: crypto.randomUUID(),
            content: newTodo.trim(),
            done: false
        }
        dispatch(createTodo(payload));
        setNewTodo('');
    }

    const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
        if (e.key === 'Enter') handleCreateTodo();
    }

    const closeDialog = () => {
        setIsDialogOpen(false);
        setNewTodo('');
    }

    return (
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
            <button
                onClick={handleCreateTodo}
                className="todo-create-button">Add</button>

            <EmptyTodoDialog
                open={isDialogOpen}
                onClose={closeDialog}
                onExited={() => inputRef.current?.focus()}
            />
        </div>
    )
}

export default TodoCreate
