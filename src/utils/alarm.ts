const NOTES = [1319, 988, 1319, 988];

/** A short, cheerful "ring ring" made with the Web Audio API (no audio file needed). */
export const playAlarm = (ctx: AudioContext): void => {
    const start = ctx.currentTime;

    NOTES.forEach((frequency, i) => {
        const at = start + i * 0.18;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.value = frequency;
        gain.gain.setValueAtTime(0.0001, at);
        gain.gain.exponentialRampToValueAtTime(0.25, at + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.15);

        osc.connect(gain).connect(ctx.destination);
        osc.start(at);
        osc.stop(at + 0.17);
    });
};
