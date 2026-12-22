import { useId } from 'react';
import Dialog from '@mui/material/Dialog';
import '../css/NoteDialog.css';

interface ConfirmDeleteDialogProps {
    open: boolean;
    content: string;
    onCancel: () => void;
    onConfirm: () => void;
}

function ConfirmDeleteDialog({ open, content, onCancel, onConfirm }: ConfirmDeleteDialogProps) {
    const titleId = useId();
    const textId = useId();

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

            <h2 id={titleId} className="note-dialog-title">Erase this task?</h2>
            <p id={textId} className="note-dialog-text">
                You can undo it right after.
                <span className="note-dialog-quote">"{content}"</span>
            </p>

            <div className="note-dialog-actions">
                <button className="note-dialog-button note-dialog-button-ghost" onClick={onCancel} autoFocus>Keep it</button>
                <button className="note-dialog-button note-dialog-button-danger" onClick={onConfirm}>Erase</button>
            </div>
        </Dialog>
    )
}

export default ConfirmDeleteDialog
