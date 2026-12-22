import { useAppSelector } from '../redux/hooks';
import '../css/TodoList.css';
import TodoItem from './TodoItem';
import type { FilterType, TodoType } from '../types/Types';
import { matchesDay } from '../utils/date';

const emptyMessages: Record<FilterType, string> = {
    all: 'Nothing to do yet. Write your first task above.',
    active: 'All done. Nice work!',
    done: 'Nothing finished yet. Keep going.',
};

interface TodoListProps {
    onStartTimer: (id: string) => void;
}

function TodoList({ onStartTimer }: TodoListProps) {
    const { todos, filter, selectedDate } = useAppSelector((state) => state.todo)

    const dayTodos = todos.filter((todo) => matchesDay(todo, selectedDate));
    const visibleTodos = dayTodos.filter((todo) => {
        if (filter === 'active') return !todo.done;
        if (filter === 'done') return todo.done;
        return true;
    });
    const sortedTodoItems = [...visibleTodos].sort((a, b) => Number(a.done) - Number(b.done));

    if (visibleTodos.length === 0) {
        const message = dayTodos.length === 0
            ? (selectedDate ? 'Nothing planned for this day yet.' : emptyMessages.all)
            : emptyMessages[filter];
        return <p className="todo-list-empty">{message}</p>;
    }

    return (
        <ul className="todo-list">
            {sortedTodoItems.map((todo: TodoType) => (
                <TodoItem key={todo.id} todo={todo} onStartTimer={onStartTimer} />
            ))}
        </ul>
    )
}

export default TodoList
