import Dialog from '@mui/material/Dialog';
import '../css/NoteDialog.css';

interface EmptyTodoDialogProps {
    open: boolean;
    onClose: () => void;
    onExited?: () => void;
}

function EmptyTodoDialog({ open, onClose, onExited }: EmptyTodoDialogProps) {
    return (
        <Dialog
            open={open}
            onClose={onClose}
            disableRestoreFocus
            aria-labelledby="empty-dialog-title"
            aria-describedby="empty-dialog-text"
            slotProps={{
                paper: { className: 'note-dialog' },
                backdrop: { className: 'note-dialog-backdrop' },
                transition: { onExited },
            }}
        >
            <span className="note-dialog-tape" aria-hidden="true"></span>

            <h2 id="empty-dialog-title" className="note-dialog-title">Oops, the line is empty</h2>
            <p id="empty-dialog-text" className="note-dialog-text">
                Write something on the line before adding it to your list.
            </p>

            <div className="note-dialog-actions">
                <button className="note-dialog-button" onClick={onClose} autoFocus>Got it</button>
            </div>
        </Dialog>
    )
}

export default EmptyTodoDialog
