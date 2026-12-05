import { useCallback, useRef, useState } from 'react';
import { SoundService } from '../services/SoundService.js';

export function useSound(initialEnabled = true) {
    const soundRef = useRef(null);
    if (!soundRef.current) {
        soundRef.current = new SoundService();
        soundRef.current.setEnabled(initialEnabled);
    }

    const [isSoundEnabled, setIsSoundEnabled] = useState(initialEnabled);

    const toggleSound = useCallback(() => {
        setIsSoundEnabled((prev) => {
            const next = !prev;
            soundRef.current.setEnabled(next);
            if (next) {
                soundRef.current.playTick();
            }
            return next;
        });
    }, []);

    return {
        isSoundEnabled,
        toggleSound,
        sound: soundRef.current,
    };
}