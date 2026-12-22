import { useAppDispatch } from '../redux/hooks';
import '../css/TodoItem.css';
import type { TodoType } from '../types/Types';
import { removeTodoById, toggleTodo, updateTodo } from '../redux/todoSlice';
import { useState } from 'react';
import { GiCheckMark } from "react-icons/gi";
import { TfiAlarmClock, TfiClose } from 'react-icons/tfi';
import ConfirmDeleteDialog from './ConfirmDeleteDialog';
import { formatDayChip } from '../utils/date';

interface TodoItemProps {
    todo: TodoType;
    onStartTimer: (id: string) => void;
}

function TodoItem({ todo, onStartTimer }: TodoItemProps) {
    const { id, content, done, date, pomodoros } = todo;
    const [isEdit, setIsEdit] = useState<boolean>(false);
    const [editedContent, setEditedContent] = useState<string>(content);
    const [editedDate, setEditedDate] = useState<string>(date ?? '');
    const [isConfirmOpen, setIsConfirmOpen] = useState<boolean>(false);
    const dispatch = useAppDispatch();

    const confirmDelete = () => {
        setIsConfirmOpen(false);
        dispatch(removeTodoById(id));
    }

    const saveEdit = () => {
        if (editedContent.trim().length === 0) return;
        dispatch(updateTodo({ id, content: editedContent, date: editedDate }));
        setIsEdit(false);
    }

    const cancelEdit = () => {
        setEditedContent(content);
        setEditedDate(date ?? '');
        setIsEdit(false);
    }
    return (
        <li className={`todo-item ${done ? 'todo-item-done' : ''} ${isEdit ? 'todo-item-editing' : ''}`}>
            <button onClick={() => dispatch(toggleTodo(id))} className="todo-check" aria-label={done ? 'Mark as not done' : 'Mark as done'}>
                {done && <span className="todo-check-mark">✓</span>}
            </button>
            {isEdit ? (
                <input
                    className="todo-edit-input"
                    value={editedContent}
                    onChange={(e) => setEditedContent(e.target.value)}
                    aria-label="Edit task"
                    autoFocus
                    onKeyDown={(e) => {
                        if (e.key === 'Enter') saveEdit();
                        if (e.key === 'Escape') cancelEdit();
                    }}
                />
            ) : (
                <span className="todo-text">{content}</span>
            )}

            {isEdit ? (
                <input
                    type="date"
                    className="todo-date-input"
                    value={editedDate}
                    onChange={(e) => setEditedDate(e.target.value)}
                    aria-label="Day of the task"
                />
            ) : (
                <>
                    {date && <span className="todo-day">{formatDayChip(date)}</span>}
                    {pomodoros ? (
                        <span className="todo-sessions" title={`${pomodoros} focus ${pomodoros === 1 ? 'session' : 'sessions'}`}>
                            <TfiAlarmClock aria-hidden="true" /> {pomodoros}
                        </span>
                    ) : null}
                </>
            )}

            <div className="todo-actions">
                {
                    isEdit ?
                        (<>
                            <button className="todo-icon-button todo-icon-save" onClick={() => saveEdit()} aria-label="Save">
                                <GiCheckMark />
                            </button>
                            <button className="todo-icon-button todo-icon-cancel" aria-label="Cancel"
                                onClick={() => cancelEdit()}>
                                <TfiClose />
                            </button>
                        </>) : (<>
                            {!done && <button className="todo-action todo-action-focus" onClick={() => onStartTimer(id)}>focus</button>}
                            <button className="todo-action" onClick={() => setIsEdit(true)}>edit</button>
                        </>)

                }

                <button className="todo-action todo-action-erase"
                    onClick={() => setIsConfirmOpen(true)}
                >erase</button>
            </div>

            <ConfirmDeleteDialog
                open={isConfirmOpen}
                content={content}
                onCancel={() => setIsConfirmOpen(false)}
                onConfirm={confirmDelete}
            />
        </li>
    )
}

export default TodoItem
