import { useState } from 'react';
import '../css/TodoFilter.css';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { clearTodos, setFilter } from '../redux/todoSlice';
import type { FilterType } from '../types/Types';
import ClearAllDialog from './ClearAllDialog';
import { describeSelection, matchesDay } from '../utils/date';

function TodoFilter() {
    const { todos, filter: activeFilter, selectedDate } = useAppSelector((state) => state.todo);
    const [isClearOpen, setIsClearOpen] = useState<boolean>(false);
    const dispatch = useAppDispatch();

    const dayTodos = todos.filter((todo) => matchesDay(todo, selectedDate));
    const scope = describeSelection(selectedDate);

    const filters: { value: FilterType, label: string, count: number }[] = [
        { value: 'all', label: 'All', count: dayTodos.length },
        { value: 'active', label: 'Active', count: dayTodos.filter((todo) => !todo.done).length },
        { value: 'done', label: 'Done', count: dayTodos.filter((todo) => todo.done).length },
    ];

    const confirmClear = () => {
        setIsClearOpen(false);
        dispatch(clearTodos(selectedDate));
    }

    return (
        <nav className="todo-filter" aria-label="Filter tasks">
            {filters.map((filter) => (
                <button
                    key={filter.value}
                    onClick={() => dispatch(setFilter(filter.value))}
                    className={`todo-filter-tab ${activeFilter === filter.value ? 'todo-filter-tab-active' : ''}`}
                    aria-pressed={activeFilter === filter.value}
                >
                    <span className="todo-filter-text">{filter.label}</span>
                    <span className="todo-filter-count">{filter.count}</span>
                </button>
            ))}

            <button
                className="todo-clear-all"
                onClick={() => setIsClearOpen(true)}
                disabled={dayTodos.length === 0}
            >
                {scope ? 'erase these' : 'erase all'}
            </button>

            <ClearAllDialog
                open={isClearOpen}
                count={dayTodos.length}
                scope={scope}
                onCancel={() => setIsClearOpen(false)}
                onConfirm={confirmClear}
            />
        </nav>
    )
}

export default TodoFilter
