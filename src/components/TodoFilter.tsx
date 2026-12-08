import '../css/TodoFilter.css';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { setFilter } from '../redux/todoSlice';
import type { FilterType } from '../types/Types';

function TodoFilter() {
    const { todos, filter: activeFilter } = useAppSelector((state) => state.todo);
    const dispatch = useAppDispatch();

    const filters: { value: FilterType, label: string, count: number }[] = [
        { value: 'all', label: 'All', count: todos.length },
        { value: 'active', label: 'Active', count: todos.filter((todo) => !todo.done).length },
        { value: 'done', label: 'Done', count: todos.filter((todo) => todo.done).length },
    ];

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
        </nav>
    )
}

export default TodoFilter
