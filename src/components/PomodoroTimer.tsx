import { useEffect, useRef, useState } from 'react';
import '../css/PomodoroTimer.css';
import { useAppDispatch } from '../redux/hooks';
import { addPomodoro, setFocusMinutes } from '../redux/todoSlice';
import type { TodoType } from '../types/Types';
import { playAlarm } from '../utils/alarm';

type Mode = 'focus' | 'break';

const DEFAULT_MINUTES = 25;
const BREAK_MINUTES = 5;
const MAX_MINUTES = 180;

const RING_RADIUS = 63;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
};

interface PomodoroTimerProps {
    todo: TodoType;
    onClose: () => void;
}

function PomodoroTimer({ todo, onClose }: PomodoroTimerProps) {
    const [mode, setMode] = useState<Mode>('focus');
    // Lengths in minutes. The focus length is remembered on the task.
    const [minutes, setMinutes] = useState<Record<Mode, number>>({
        focus: todo.focusMinutes ?? DEFAULT_MINUTES,
        break: BREAK_MINUTES,
    });
    // What is typed in the boxes, which can be empty or half-written while typing.
    const [drafts, setDrafts] = useState<Record<Mode, string>>({
        focus: String(todo.focusMinutes ?? DEFAULT_MINUTES),
        break: String(BREAK_MINUTES),
    });
    const [remaining, setRemaining] = useState<number>((todo.focusMinutes ?? DEFAULT_MINUTES) * 60);
    const [running, setRunning] = useState<boolean>(false);
    const [ringing, setRinging] = useState<boolean>(false);
    const endRef = useRef<number>(0);
    const audioRef = useRef<AudioContext | null>(null);
    const dispatch = useAppDispatch();

    const total = minutes[mode] * 60;
    const progress = remaining / total;

    // Counts down against a real end time, so it stays accurate even if the tab sleeps.
    useEffect(() => {
        if (!running) return;
        const id = setInterval(() => {
            const left = Math.max(0, Math.ceil((endRef.current - Date.now()) / 1000));
            setRemaining(left);
            if (left === 0) {
                setRunning(false);
                setRinging(true);
                if (mode === 'focus') dispatch(addPomodoro(todo.id));
            }
        }, 250);
        return () => clearInterval(id);
    }, [running, mode, dispatch, todo.id]);

    // Rings again every couple of seconds until it is dismissed.
    useEffect(() => {
        if (!ringing) return;
        const ring = () => {
            if (audioRef.current) playAlarm(audioRef.current);
        };
        ring();
        const id = setInterval(ring, 1600);
        return () => clearInterval(id);
    }, [ringing]);

    const start = () => {
        // The audio context is created on a click, because browsers block sound before that.
        audioRef.current ??= new AudioContext();
        void audioRef.current.resume();
        endRef.current = Date.now() + remaining * 1000;
        setRunning(true);
    };

    const switchMode = (next: Mode) => {
        setRunning(false);
        setRinging(false);
        setMode(next);
        setRemaining(minutes[next] * 60);
    };

    const changeMinutes = (target: Mode, text: string) => {
        setDrafts({ ...drafts, [target]: text });
        const value = Number(text);
        if (!Number.isInteger(value) || value < 1 || value > MAX_MINUTES) return;
        setMinutes({ ...minutes, [target]: value });
        if (target === mode) setRemaining(value * 60);
        if (target === 'focus') dispatch(setFocusMinutes({ id: todo.id, minutes: value }));
    };

    // When the box is left empty or invalid, show the length that is really used.
    const restoreDraft = (target: Mode) => {
        setDrafts({ ...drafts, [target]: String(minutes[target]) });
    };

    const locked = running || ringing;

    const reset = () => {
        setRunning(false);
        setRemaining(total);
    };

    const dismiss = () => switchMode(mode === 'focus' ? 'break' : 'focus');

    const handAngle = 360 * (1 - progress);
    const sessions = todo.pomodoros ?? 0;

    return (
        <section className={`pomodoro pomodoro-${mode} ${ringing ? 'pomodoro-ringing' : ''}`} aria-label="Pomodoro timer">
            <span className="pomodoro-tape" aria-hidden="true"></span>
            <button className="pomodoro-close" onClick={onClose} aria-label="Close timer">✕</button>

            <svg className="pomodoro-clock" viewBox="0 0 200 200" role="img" aria-label={`${formatTime(remaining)} left`}>
                <g className="pomodoro-bells">
                    <circle className="pomodoro-bell" cx="52" cy="50" r="19" />
                    <circle className="pomodoro-bell" cx="148" cy="50" r="19" />
                    <circle className="pomodoro-bell-shine" cx="46" cy="44" r="5" />
                    <circle className="pomodoro-bell-shine" cx="142" cy="44" r="5" />
                    <rect className="pomodoro-hammer" x="96" y="26" width="8" height="16" rx="4" />
                </g>
                <path className="pomodoro-leg" d="M58 168 L44 184 M142 168 L156 184" />
                <circle className="pomodoro-body" cx="100" cy="110" r="74" />
                <circle className="pomodoro-face" cx="100" cy="110" r="58" />
                <circle className="pomodoro-ring-track" cx="100" cy="110" r={RING_RADIUS} />
                <circle
                    className="pomodoro-ring"
                    cx="100"
                    cy="110"
                    r={RING_RADIUS}
                    strokeDasharray={RING_LENGTH}
                    strokeDashoffset={RING_LENGTH * (1 - progress)}
                    transform="rotate(-90 100 110)"
                />
                <g className="pomodoro-eyes">
                    <ellipse cx="82" cy="98" rx="4.5" ry={ringing ? 2 : 6} />
                    <ellipse cx="118" cy="98" rx="4.5" ry={ringing ? 2 : 6} />
                </g>
                <circle className="pomodoro-cheek" cx="70" cy="114" r="7" />
                <circle className="pomodoro-cheek" cx="130" cy="114" r="7" />
                <path className="pomodoro-smile" d={ringing ? 'M88 118 Q100 136 112 118 Z' : 'M89 117 Q100 128 111 117'} />
                <line className="pomodoro-hand" x1="100" y1="110" x2="100" y2="68" transform={`rotate(${handAngle} 100 110)`} />
                <circle className="pomodoro-pin" cx="100" cy="110" r="5" />
            </svg>

            <div className="pomodoro-info">
                <span className="pomodoro-mode">{mode === 'focus' ? 'focus time' : 'break time'}</span>
                <span className="pomodoro-time">{formatTime(remaining)}</span>
                <span className="pomodoro-task" title={todo.content}>{todo.content}</span>
                <span className="pomodoro-sessions">
                    {sessions === 0 ? 'no sessions yet' : `${sessions} ${sessions === 1 ? 'session' : 'sessions'} done`}
                </span>

                <div className="pomodoro-controls">
                    {ringing ? (
                        <button className="pomodoro-button pomodoro-button-main" onClick={dismiss} autoFocus>
                            {mode === 'focus' ? 'Time for a break' : 'Back to work'}
                        </button>
                    ) : (
                        <>
                            {running ? (
                                <button className="pomodoro-button pomodoro-button-main" onClick={() => setRunning(false)}>Pause</button>
                            ) : (
                                <button className="pomodoro-button pomodoro-button-main" onClick={start}>
                                    {remaining === total ? 'Start' : 'Resume'}
                                </button>
                            )}
                            <button className="pomodoro-button" onClick={reset}>Reset</button>
                        </>
                    )}
                </div>

                <div className="pomodoro-modes">
                    {(['focus', 'break'] as const).map((m) => (
                        <div key={m} className="pomodoro-mode-group">
                            <button
                                className={`pomodoro-mode-tab ${mode === m ? 'pomodoro-mode-tab-active' : ''}`}
                                onClick={() => switchMode(m)}
                                aria-pressed={mode === m}
                            >{m}</button>
                            <input
                                type="number"
                                inputMode="numeric"
                                className="pomodoro-minutes"
                                min={1}
                                max={MAX_MINUTES}
                                value={drafts[m]}
                                disabled={locked}
                                onChange={(e) => changeMinutes(m, e.target.value)}
                                onBlur={() => restoreDraft(m)}
                                aria-label={`${m === 'focus' ? 'Focus' : 'Break'} minutes`}
                            />
                            <span className="pomodoro-minutes-unit">min</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default PomodoroTimer
