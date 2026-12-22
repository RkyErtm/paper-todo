import '../css/DayNotice.css';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { setSelectedDate } from '../redux/todoSlice';
import { describeSelection } from '../utils/date';

/** A line above the list that says which day is picked, so a narrowed list is never a surprise. */
function DayNotice() {
    const { selectedDate } = useAppSelector((state) => state.todo);
    const dispatch = useAppDispatch();
    const scope = describeSelection(selectedDate);

    if (!scope) return null;

    return (
        <p className="day-notice" role="status">
            <span>Showing <strong>{scope}</strong></span>
            <button className="todo-action" onClick={() => dispatch(setSelectedDate(null))}>show all</button>
        </p>
    )
}

export default DayNotice
