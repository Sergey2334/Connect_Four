import { motion } from 'framer-motion';
import { Award, Bot, Clock, RotateCcw, Trophy } from 'lucide-react';
import { TIMER_CONFIG } from '../config/gameConfig.js';

export function StatsPanel({
                               gameState,
                               timers,
                               stats,
                               turnLimitSec = TIMER_CONFIG.TURN_LIMIT_SEC,
                               aiThinkSec = TIMER_CONFIG.AI_THINK_SEC,
                               onResetStats,
                           }) {
    const { players, currentPlayer } = gameState;
    const { isGameRunning, turnSecondsLeft, aiSecondsLeft } = timers;

    const p1 = players[0];
    const p2 = players[1];
    const isP2Turn = currentPlayer.id === p2?.id;

    const activeRemaining =
        aiSecondsLeft > 0
            ? Math.min(aiSecondsLeft, aiThinkSec)
            : Math.min(turnSecondsLeft, turnLimitSec);

    const activeTotal = aiSecondsLeft > 0 ? aiThinkSec : turnLimitSec;

    return (
        <aside className="c4-side-panel c4-stats-panel" aria-label="Game Statistics">
            <div className="c4-panel-heading">
                <span>Stats</span>
                <button
                    type="button"
                    className="counter"
                    style={{ padding: '3px 8px', fontSize: '11px' }}
                    onClick={onResetStats}
                    title="Reset saved statistics"
                >
                    <RotateCcw size={12} />
                    <span>Reset</span>
                </button>
            </div>

            {/* First Card: 2-Sided 3D Coin-Flip Disc + "TURN" */}
            <div
                className={`c4-stat-block ${isGameRunning ? 'is-active' : ''}`}
                style={{
                    alignItems: 'center',
                    textAlign: 'center',
                    padding: '16px 12px',
                    gap: '10px',
                    perspective: '600px',
                }}
            >
                <motion.div
                    aria-hidden="true"
                    style={{
                        width: '44px',
                        height: '44px',
                        position: 'relative',
                        transformStyle: 'preserve-3d',
                    }}
                    animate={{ rotateY: isP2Turn ? 180 : 0 }}
                    transition={{ duration: 0.55, ease: 'easeInOut' }}
                >
                    {/* Front Face: Player 1 Color */}
                    <div
                        style={{
                            position: 'absolute',
                            inset: 0,
                            borderRadius: '50%',
                            backgroundColor: p1?.color,
                            border: '2px solid rgba(255, 255, 255, 0.45)',
                            boxShadow: `inset 0 -4px 8px rgba(0, 0, 0, 0.35), 0 0 16px ${p1?.color}`,
                            backfaceVisibility: 'hidden',
                        }}
                    />

                    {/* Back Face: Player 2 / AI Color */}
                    <div
                        style={{
                            position: 'absolute',
                            inset: 0,
                            borderRadius: '50%',
                            backgroundColor: p2?.color,
                            border: '2px solid rgba(255, 255, 255, 0.45)',
                            boxShadow: `inset 0 -4px 8px rgba(0, 0, 0, 0.35), 0 0 16px ${p2?.color}`,
                            transform: 'rotateY(180deg)',
                            backfaceVisibility: 'hidden',
                        }}
                    />
                </motion.div>

                <div
                    style={{
                        fontFamily: 'var(--mono)',
                        fontSize: '15px',
                        fontWeight: 800,
                        letterSpacing: '0.16em',
                        textTransform: 'uppercase',
                        color: 'var(--text-h)',
                    }}
                >
                    TURN
                </div>

                {isGameRunning && (
                    <div
                        style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '5px',
                            fontFamily: 'var(--mono)',
                            fontSize: '12px',
                            fontWeight: 700,
                            padding: '3px 10px',
                            borderRadius: '999px',
                            background: 'var(--bg)',
                            border: '1px solid var(--border)',
                            color: activeRemaining <= 3 ? '#ef4444' : 'var(--accent)',
                        }}
                    >
                        <Clock size={13} />
                        <span>
              {activeRemaining}s / {activeTotal}s
            </span>
                    </div>
                )}
            </div>

            {/* Player 1 & Player 2 Cards (Includes Wins + Cumulative Token Points) */}
            {players.map((player, idx) => {
                const isCurrent = isGameRunning && player.id === currentPlayer.id;
                const points = idx === 0 ? stats.p1Points : stats.p2Points;
                const playerWins = idx === 0 ? stats.wins : stats.losses;

                return (
                    <div
                        key={player.id}
                        className={`c4-stat-block ${isCurrent ? 'is-active' : ''}`}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span
                  style={{
                      width: '16px',
                      height: '16px',
                      borderRadius: '50%',
                      backgroundColor: player.color,
                      flexShrink: 0,
                  }}
              />
                            <span className="c4-stat-value">{player.name}</span>
                            {player.isComputer && <Bot size={14} />}
                        </div>

                        <div
                            style={{
                                display: 'flex',
                                flexDirection: 'column',
                                gap: '4px',
                                fontFamily: 'var(--mono)',
                                fontSize: '12px',
                                color: 'var(--text)',
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <Award size={13} style={{ color: '#10b981' }} />
                                <span>{playerWins} wins</span>
                            </div>

                            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                <Trophy size={13} style={{ color: 'var(--accent)' }} />
                                <span>{points} cumulative pts</span>
                            </div>
                        </div>
                    </div>
                );
            })}
        </aside>
    );
}