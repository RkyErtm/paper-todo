import { useState } from 'react';
import '../css/WeekPlanner.css';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { setSelectedDate } from '../redux/todoSlice';
import { getWeekDays, toISODate } from '../utils/date';

const MAX_PREVIEW = 3;

function WeekPlanner() {
    const { todos, selectedDate } = useAppSelector((state) => state.todo);
    const [weekOffset, setWeekOffset] = useState<number>(0);
    const dispatch = useAppDispatch();

    const days = getWeekDays(weekOffset);
    const todayISO = toISODate(new Date());

    const first = days[0];
    const last = days[6];
    const range = first.getMonth() === last.getMonth()
        ? `${first.toLocaleDateString('en-US', { month: 'long' })} ${first.getDate()} – ${last.getDate()}`
        : `${first.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} – ${last.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;

    const toggleDay = (iso: string) => {
        dispatch(setSelectedDate(selectedDate === iso ? null : iso));
    };

    return (
        <section className="week-planner" aria-label="Weekly planner">
            <div className="week-planner-head">
                <button className="week-planner-nav" onClick={() => setWeekOffset(weekOffset - 1)} aria-label="Previous week">‹</button>
                <h2 className="week-planner-title">{range}</h2>
                <button className="week-planner-nav" onClick={() => setWeekOffset(weekOffset + 1)} aria-label="Next week">›</button>
                {weekOffset !== 0 && (
                    <button className="week-planner-today" onClick={() => setWeekOffset(0)}>this week</button>
                )}            </div>

            <div className="week-planner-grid">
                {days.map((day) => {
                    const iso = toISODate(day);
                    const dayTodos = todos.filter((todo) => todo.date === iso);
                    const isSelected = selectedDate === iso;
                    const isToday = iso === todayISO;

                    return (
                        <button
                            key={iso}
                            onClick={() => toggleDay(iso)}
                            aria-pressed={isSelected}
                            aria-label={`${day.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}, ${dayTodos.length} tasks`}
                            className={`week-day ${isSelected ? 'week-day-selected' : ''} ${isToday ? 'week-day-today' : ''}`}
                        >
                            <span className="week-day-name">{day.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                            <span className="week-day-number">{day.getDate()}</span>
                            <span className="week-day-tasks">
                                {dayTodos.slice(0, MAX_PREVIEW).map((todo) => (
                                    <span key={todo.id} className={`week-day-task ${todo.done ? 'week-day-task-done' : ''}`}>{todo.content}</span>
                                ))}
                            </span>
                            {dayTodos.length > MAX_PREVIEW && (
                                <span className="week-day-more">+{dayTodos.length - MAX_PREVIEW} more</span>
                            )}
                        </button>
                    );
                })}
            </div>
        </section>
    )
}

export default WeekPlanner
