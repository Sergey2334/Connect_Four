import { useState } from 'react';
import { ChevronDown, ChevronUp, Sliders } from 'lucide-react';
import { TIMER_CONFIG } from '../config/gameConfig.js';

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
                className="c4-toggle-pill"
                style={{ border: 'none', padding: 0, background: 'transparent' }}
                onClick={() => setIsOpen((prev) => !prev)}
                aria-expanded={isOpen}
            >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
          <Sliders size={13} style={{ color: 'var(--accent)' }} />
          <span>Advanced Settings</span>
        </span>
                {isOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
            </button>

            {isOpen && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '6px' }}>
                    {timerSliders.map((slider) => (
                        <div
                            key={slider.label}
                            style={{
                                display: 'grid',
                                gridTemplateColumns: '64px 1fr 40px',
                                alignItems: 'center',
                                gap: '6px',
                            }}
                        >
                            <span style={{ fontSize: '11px', fontFamily: 'var(--mono)' }}>{slider.label}</span>
                            <input
                                type="range"
                                className="c4-range"
                                min={slider.min}
                                max={slider.max}
                                value={slider.value}
                                onChange={(e) => slider.onChange && slider.onChange(Number(e.target.value))}
                            />
                            <code style={{ textAlign: 'center', padding: '2px 4px', fontSize: '11px' }}>
                                {slider.value}s
                            </code>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}