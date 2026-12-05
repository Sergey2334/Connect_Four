import {Check, RotateCcw, Square} from 'lucide-react';
import {BOARD_CONSTRAINTS, GAME_MODE, PLAYER_COLORS} from '../config/gameConfig.js';
import {AdvancedTimersSection} from './AdvancedTimersSection.jsx';

const BOARD_THEME_COLORS = [
    {id: 'default', label: 'Theme Default', value: 'var(--code-bg)'},
    {id: 'classic-blue', label: 'Classic Blue', value: '#1d4ed8'},
    {id: 'royal-purple', label: 'Royal Purple', value: '#581c87'},
    {id: 'emerald-dark', label: 'Deep Emerald', value: '#065f46'},
];

export function SettingsPanel({
                                  rows = BOARD_CONSTRAINTS.DEFAULT_ROWS,
                                  cols = BOARD_CONSTRAINTS.DEFAULT_COLS,
                                  mode = GAME_MODE.PVP,
                                  p1Name = 'Player 1',
                                  p2Name = 'Player 2',
                                  p1Color = PLAYER_COLORS[0].hex,
                                  p2Color = PLAYER_COLORS[1].hex,
                                  boardColor = 'var(--code-bg)',
                                  turnLimitSec,
                                  undoWindowSec,
                                  aiThinkSec,
                                  replayIntervalSec,
                                  isGameRunning = false,
                                  onChangeRows,
                                  onChangeCols,
                                  onChangeMode,
                                  onChangeP1Name,
                                  onChangeP2Name,
                                  onChangeP1Color,
                                  onChangeP2Color,
                                  onChangeBoardColor,
                                  onChangeTurnLimitSec,
                                  onChangeUndoWindowSec,
                                  onChangeAiThinkSec,
                                  onChangeReplayIntervalSec,
                                  onResetDefaults,
                                  onStartGame,
                                  onResetGame,
                              }) {
    const isPvpSelected = mode === GAME_MODE.PVP;
    const isPveSelected = mode === GAME_MODE.PVE;

    return (
        <aside className="c4-side-panel c4-config-panel" aria-label="Game Settings">
            <div className="c4-panel-heading">
                <span>Config</span>
                {onResetDefaults && (
                    <button
                        type="button"
                        className="counter"
                        style={{padding: '3px 8px', fontSize: '11px'}}
                        onClick={onResetDefaults}
                        title="Reset settings back to default"
                    >
                        <RotateCcw size={12}/>
                        <span>Default</span>
                    </button>
                )}
            </div>

            {!isGameRunning && (
                <>
                    <div className="c4-stat-block">
            <span className="c4-stat-label">
              Game Mode ({isPvpSelected ? '2 Players' : 'vs. AI'})
            </span>
                        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px'}}>
                            <button
                                type="button"
                                aria-pressed={isPvpSelected}
                                className={`c4-toggle-pill ${isPvpSelected ? 'is-on' : ''}`}
                                style={
                                    isPvpSelected
                                        ? {
                                            border: '2px solid var(--accent)',
                                            boxShadow: '0 0 12px var(--accent-glow)',
                                            fontWeight: 700
                                        }
                                        : undefined
                                }
                                onClick={() => onChangeMode && onChangeMode(GAME_MODE.PVP)}
                            >
                                <span>2 Players</span>
                                {isPvpSelected && <Check size={14}/>}
                            </button>

                            <button
                                type="button"
                                aria-pressed={isPveSelected}
                                className={`c4-toggle-pill ${isPveSelected ? 'is-on' : ''}`}
                                style={
                                    isPveSelected
                                        ? {
                                            border: '2px solid var(--accent)',
                                            boxShadow: '0 0 12px var(--accent-glow)',
                                            fontWeight: 700
                                        }
                                        : undefined
                                }
                                onClick={() => onChangeMode && onChangeMode(GAME_MODE.PVE)}
                            >
                                <span>vs. AI</span>
                                {isPveSelected && <Check size={14}/>}
                            </button>
                        </div>
                    </div>

                    <div className="c4-stat-block">
                        <span className="c4-stat-label">Board Size ({rows} × {cols})</span>
                        {[
                            {
                                label: 'Rows',
                                min: BOARD_CONSTRAINTS.MIN_ROWS,
                                max: BOARD_CONSTRAINTS.MAX_ROWS,
                                val: rows,
                                fn: onChangeRows
                            },
                            {
                                label: 'Cols',
                                min: BOARD_CONSTRAINTS.MIN_COLS,
                                max: BOARD_CONSTRAINTS.MAX_COLS,
                                val: cols,
                                fn: onChangeCols
                            },
                        ].map((s) => (
                            <div key={s.label} style={{
                                display: 'grid',
                                gridTemplateColumns: '52px 1fr 36px',
                                alignItems: 'center',
                                gap: '8px'
                            }}>
                                <span style={{fontSize: '12px', fontFamily: 'var(--mono)'}}>{s.label}</span>
                                <input
                                    type="range"
                                    className="c4-range"
                                    min={s.min}
                                    max={s.max}
                                    value={s.val}
                                    onChange={(e) => s.fn && s.fn(Number(e.target.value))}
                                />
                                <code style={{textAlign: 'center', padding: '2px 6px', fontSize: '12px'}}>{s.val}</code>
                            </div>
                        ))}
                    </div>
                </>
            )}

            <div className="c4-stat-block">
                <span className="c4-stat-label">Player 1 Name &amp; Color</span>
                <input
                    type="text"
                    maxLength={18}
                    className="c4-input"
                    value={p1Name}
                    onChange={(e) => onChangeP1Name && onChangeP1Name(e.target.value)}
                    placeholder="Player 1"
                />
                <div className="c4-swatches">
                    {PLAYER_COLORS.map((c) => (
                        <button
                            key={c.id}
                            type="button"
                            disabled={c.hex === p2Color}
                            className={`c4-swatch ${p1Color === c.hex ? 'is-selected' : ''}`}
                            style={{backgroundColor: c.hex}}
                            title={c.label}
                            onClick={() => onChangeP1Color && onChangeP1Color(c.hex)}
                        />
                    ))}
                </div>

                <span className="c4-stat-label" style={{marginTop: '6px'}}>
          {isPveSelected ? 'Computer (AI) Color' : 'Player 2 Name & Color'}
        </span>
                {isPvpSelected && (
                    <input
                        type="text"
                        maxLength={18}
                        className="c4-input"
                        value={p2Name}
                        onChange={(e) => onChangeP2Name && onChangeP2Name(e.target.value)}
                        placeholder="Player 2"
                    />
                )}
                <div className="c4-swatches">
                    {PLAYER_COLORS.map((c) => (
                        <button
                            key={c.id}
                            type="button"
                            disabled={c.hex === p1Color}
                            className={`c4-swatch ${p2Color === c.hex ? 'is-selected' : ''}`}
                            style={{backgroundColor: c.hex}}
                            title={c.label}
                            onClick={() => onChangeP2Color && onChangeP2Color(c.hex)}
                        />
                    ))}
                </div>
            </div>

            <div className="c4-stat-block">
                <span className="c4-stat-label">Board Color</span>
                <div className="c4-swatches">
                    {BOARD_THEME_COLORS.map((b) => (
                        <button
                            key={b.id}
                            type="button"
                            className={`c4-swatch ${boardColor === b.value ? 'is-selected' : ''}`}
                            style={{backgroundColor: b.id === 'default' ? '#2e303a' : b.value}}
                            title={b.label}
                            onClick={() => onChangeBoardColor && onChangeBoardColor(b.value)}
                        />
                    ))}
                </div>
            </div>

            <AdvancedTimersSection
                turnLimitSec={turnLimitSec}
                undoWindowSec={undoWindowSec}
                aiThinkSec={aiThinkSec}
                replayIntervalSec={replayIntervalSec}
                onChangeTurnLimitSec={onChangeTurnLimitSec}
                onChangeUndoWindowSec={onChangeUndoWindowSec}
                onChangeAiThinkSec={onChangeAiThinkSec}
                onChangeReplayIntervalSec={onChangeReplayIntervalSec}
            />

            {!isGameRunning ? (
                <button type="button" className="counter" style={{justifyContent: 'center', width: '100%'}}
                        onClick={onStartGame}>
                    Start Game
                </button>
            ) : (
                <div style={{display: 'flex', flexDirection: 'column', gap: '8px'}}>
                    <button type="button" className="counter" style={{justifyContent: 'center', width: '100%'}}
                            onClick={onStartGame}>
                        <RotateCcw size={14}/>
                        <span>Restart Match</span>
                    </button>

                    {onResetGame && (
                        <button
                            type="button"
                            className="counter"
                            style={{
                                justifyContent: 'center',
                                width: '100%',
                                color: '#ef4444',
                                background: 'rgba(239, 68, 68, 0.12)',
                                borderColor: 'rgba(239, 68, 68, 0.35)',
                            }}
                            onClick={onResetGame}
                        >
                            <Square size={14}/>
                            <span>Reset Game</span>
                        </button>
                    )}
                </div>
            )}
        </aside>
    );
}