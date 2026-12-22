import { useId } from 'react';
import Dialog from '@mui/material/Dialog';
import '../css/NoteDialog.css';

interface ClearAllDialogProps {
    open: boolean;
    count: number;
    /** Description of the picked day, or null when the whole page is erased. */
    scope: string | null;
    onCancel: () => void;
    onConfirm: () => void;
}

function ClearAllDialog({ open, count, scope, onCancel, onConfirm }: ClearAllDialogProps) {
    const titleId = useId();
    const textId = useId();
    const tasks = `${count} ${count === 1 ? 'task' : 'tasks'}`;

    return (
        <Dialog
            open={open}
            onClose={onCancel}
            aria-labelledby={titleId}
            aria-describedby={textId}
            slotProps={{
                paper: { className: 'note-dialog' },
                backdrop: { className: 'note-dialog-backdrop' },
            }}
        >
            <span className="note-dialog-tape" aria-hidden="true"></span>

            <h2 id={titleId} className="note-dialog-title">
                {scope ? 'Erase only this day?' : 'Erase the whole page?'}
            </h2>
            <p id={textId} className="note-dialog-text">
                {scope ? `Only the ${tasks} of ${scope} will be wiped.` : `All ${tasks} will be wiped.`}
                <span className="note-dialog-quote">You can undo it right after.</span>
            </p>

            <div className="note-dialog-actions">
                <button className="note-dialog-button note-dialog-button-ghost" onClick={onCancel} autoFocus>Keep them</button>
                <button className="note-dialog-button note-dialog-button-danger" onClick={onConfirm}>
                    {scope ? 'Erase these' : 'Erase all'}
                </button>
            </div>
        </Dialog>
    )
}

export default ClearAllDialog
