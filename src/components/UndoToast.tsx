import { useEffect } from 'react';
import '../css/UndoToast.css';
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { dismissUndo, undoRemove } from '../redux/todoSlice';

const VISIBLE_MS = 8000;

/** Sticky note at the bottom of the page that lets you take back the last erase. */
function UndoToast() {
    const { removed } = useAppSelector((state) => state.todo);
    const dispatch = useAppDispatch();

    // Every new erase gives a new `removed` array, which restarts the countdown.
    useEffect(() => {
        if (removed.length === 0) return;
        const id = setTimeout(() => dispatch(dismissUndo()), VISIBLE_MS);
        return () => clearTimeout(id);
    }, [removed, dispatch]);

    if (removed.length === 0) return null;

    const count = removed.reduce((sum, batch) => sum + batch.length, 0);

    return (
        <div className="undo-toast" role="status">
            <span className="undo-toast-tape" aria-hidden="true"></span>
            <span className="undo-toast-text">Erased {count} {count === 1 ? 'task' : 'tasks'}</span>
            <button className="undo-toast-button" onClick={() => dispatch(undoRemove())}>undo</button>
        </div>
    )
}

export default UndoToast
