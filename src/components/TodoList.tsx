import { useAppSelector } from '../redux/hooks';
import '../css/TodoList.css';
import TodoItem from './TodoItem';
import type { FilterType, TodoType } from '../types/Types';

const emptyMessages: Record<FilterType, string> = {
    all: 'Nothing to do yet. Write your first task above.',
    active: 'All done. Nice work!',
    done: 'Nothing finished yet. Keep going.',
};

function TodoList() {
    const { todos, filter } = useAppSelector((state) => state.todo)

    const visibleTodos = todos.filter((todo) => {
        if (filter === 'active') return !todo.done;
        if (filter === 'done') return todo.done;
        return true;
    });
    const sortedTodoItems = [...visibleTodos].sort((a, b) => Number(a.done) - Number(b.done));

    if (visibleTodos.length === 0) {
        const message = todos.length === 0 ? emptyMessages.all : emptyMessages[filter];
        return <p className="todo-list-empty">{message}</p>;
    }

    return (
        <ul className="todo-list">
            {sortedTodoItems.map((todo: TodoType) => (
                <TodoItem key={todo.id} todo={todo} />
            ))}
        </ul>
    )
}

export default TodoList
