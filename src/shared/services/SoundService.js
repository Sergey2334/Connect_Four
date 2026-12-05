export class SoundService {
    #ctx = null;
    #enabled = true;

    get enabled() {
        return this.#enabled;
    }

    setEnabled(value) {
        this.#enabled = Boolean(value);
    }

    async #getContext() {
        if (!this.#enabled || typeof window === 'undefined') return null;

        if (!this.#ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) {
                this.#ctx = new AudioCtx();
            }
        }

        if (this.#ctx && this.#ctx.state === 'suspended') {
            await this.#ctx.resume();
        }

        return this.#ctx;
    }

    async #playTone({
                        frequency,
                        endFrequency = null,
                        duration = 0.14,
                        type = 'sine',
                        volume = 0.18,
                        delay = 0,
                    }) {
        try {
            const ctx = await this.#getContext();
            if (!ctx) return;

            const startTime = ctx.currentTime + delay;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();

            osc.type = type;
            osc.frequency.setValueAtTime(frequency, startTime);
            if (endFrequency) {
                osc.frequency.exponentialRampToValueAtTime(endFrequency, startTime + duration);
            }

            gain.gain.setValueAtTime(volume, startTime);
            gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

            osc.connect(gain);
            gain.connect(ctx.destination);

            osc.start(startTime);
            osc.stop(startTime + duration);
        } catch {
            // Ignore Web Audio errors if blocked by browser policy
        }
    }

    playDrop() {
        this.#playTone({
            frequency: 260,
            endFrequency: 95,
            duration: 0.14,
            type: 'triangle',
            volume: 0.22,
        });
    }

    playUndo() {
        this.#playTone({
            frequency: 220,
            endFrequency: 440,
            duration: 0.15,
            type: 'sine',
            volume: 0.16,
        });
    }

    playTick() {
        this.#playTone({
            frequency: 720,
            duration: 0.05,
            type: 'sine',
            volume: 0.08,
        });
    }

    playAlert() {
        this.#playTone({
            frequency: 310,
            endFrequency: 180,
            duration: 0.22,
            type: 'sawtooth',
            volume: 0.12,
        });
    }

    playWin() {
        const notes = [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((freq, idx) => {
            this.#playTone({
                frequency: freq,
                duration: 0.22,
                type: 'triangle',
                volume: 0.18,
                delay: idx * 0.09,
            });
        });
    }
}