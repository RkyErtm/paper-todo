import { useState } from 'react';
import '../css/TodoCreate.css';
import { useAppDispatch } from '../redux/hooks';
import { createTodos } from '../redux/todoSlice';
import type { TodoType } from '../types/Types';
import { parseTodoLines } from '../utils/parseList';

interface BulkCreateProps {
    date: string;
    onClose: () => void;
}

function BulkCreate({ date, onClose }: BulkCreateProps) {
    const [text, setText] = useState<string>('');
    const dispatch = useAppDispatch();

    const lines = parseTodoLines(text);

    const handleAdd = () => {
        if (lines.length === 0) return;
        const payload: TodoType[] = lines.map((content) => ({
            id: crypto.randomUUID(),
            content,
            done: false,
            date,
        }));
        dispatch(createTodos(payload));
        onClose();
    }

    return (
        <div className="bulk-create">
            <textarea
                className="bulk-create-input"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={'Paste a list, one task per line...\n- buy milk\n- call mom'}
                aria-label="List of tasks"
                rows={5}
                autoFocus
            />
            <div className="bulk-create-footer">
                <span className="bulk-create-count">
                    {lines.length === 0 ? 'no tasks yet' : `${lines.length} ${lines.length === 1 ? 'task' : 'tasks'}${date ? ' for the chosen day' : ''}`}
                </span>
                <button className="todo-action" onClick={onClose}>cancel</button>
                <button className="todo-create-button" onClick={handleAdd} disabled={lines.length === 0}>
                    Add all
                </button>
            </div>
        </div>
    )
}

export default BulkCreate
