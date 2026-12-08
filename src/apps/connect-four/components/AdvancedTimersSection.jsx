import { useState } from 'react';
import { ChevronDown, ChevronUp, Sliders } from 'lucide-react';
import { TIMER_CONFIG } from '../config/gameConfig.js';
import styles from './AdvancedTimersSection.module.css';

export function AdvancedTimersSection({
                                          turnLimitSec = TIMER_CONFIG.TURN_LIMIT_SEC,
                                          undoWindowSec = TIMER_CONFIG.UNDO_WINDOW_SEC,
                                          aiThinkSec = TIMER_CONFIG.AI_THINK_SEC,
                                          replayIntervalSec = TIMER_CONFIG.REPLAY_INTERVAL_SEC,
                                          onChangeTurnLimitSec,
                                          onChangeUndoWindowSec,
                                          onChangeAiThinkSec,
                                          onChangeReplayIntervalSec,
                                      }) {
    const [isOpen, setIsOpen] = useState(false);

    const timerSliders = [
        { label: 'Turn', min: 3, max: 30, value: turnLimitSec, onChange: onChangeTurnLimitSec },
        { label: 'Undo', min: 1, max: 15, value: undoWindowSec, onChange: onChangeUndoWindowSec },
        { label: 'AI Delay', min: 1, max: 10, value: aiThinkSec, onChange: onChangeAiThinkSec },
        { label: 'Replay', min: 1, max: 5, value: replayIntervalSec, onChange: onChangeReplayIntervalSec },
    ];

    return (
        <div className="c4-stat-block">
            <button
                type="button"
                className={`c4-toggle-pill ${styles.accordionToggle}`}
                onClick={() => setIsOpen((prev) => !prev)}
                aria-expanded={isOpen}
            >
                <span className={styles.accordionLabel}>
                    <Sliders size={13} className={styles.accordionIcon} />
                    <span>Advanced Settings</span>
                </span>
                {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>

            {isOpen && (
                <div className={styles.slidersList}>
                    {timerSliders.map((slider) => (
                        <div key={slider.label} className={styles.sliderRow}>
                            <span className={styles.sliderLabel}>{slider.label}</span>
                            <input
                                type="range"
                                className="c4-range"
                                min={slider.min}
                                max={slider.max}
                                value={slider.value}
                                onChange={(e) => slider.onChange && slider.onChange(Number(e.target.value))}
                            />
                            <code className={styles.sliderValue}>
                                {slider.value}s
                            </code>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}