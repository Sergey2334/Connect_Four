import { motion } from 'framer-motion';
import { Award, Bot, Clock, Flame, Handshake, RotateCcw, Trophy } from 'lucide-react';
import { TIMER_CONFIG } from '../config/gameConfig.js';
import styles from './StatsPanel.module.css';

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

    const isAiThinking = currentPlayer.isComputer && aiSecondsLeft > 0;
    const isUnlimitedTurn = !isAiThinking && turnLimitSec === 0;

    const activeRemaining = isAiThinking
        ? Math.min(aiSecondsLeft, aiThinkSec)
        : isUnlimitedTurn
            ? Infinity
            : Math.min(turnSecondsLeft, turnLimitSec);

    const activeTotal = isAiThinking ? aiThinkSec : turnLimitSec;
    const isUrgent = !isUnlimitedTurn && activeRemaining <= 3;

    return (
        <aside className="c4-side-panel c4-stats-panel" aria-label="Game Statistics">
            <div className="c4-panel-heading">
                <span>Stats</span>
                <button
                    type="button"
                    className={`counter ${styles.resetButton}`}
                    onClick={onResetStats}
                    title="Reset saved statistics"
                >
                    <RotateCcw size={12} />
                    <span>Reset</span>
                </button>
            </div>

            {/* First Card: 2-Sided 3D Coin-Flip Disc + "TURN" */}
            <div className={`c4-stat-block ${isGameRunning ? 'is-active' : ''} ${styles.turnCard}`}>
                <motion.div
                    aria-hidden="true"
                    className={styles.coin}
                    animate={{ rotateY: isP2Turn ? 180 : 0 }}
                    transition={{ duration: 0.55, ease: 'easeInOut' }}
                >
                    {/* Front Face: Player 1 Color */}
                    <div
                        className={styles.coinFace}
                        style={{ '--coin-color': p1?.color }}
                    />

                    {/* Back Face: Player 2 / AI Color */}
                    <div
                        className={`${styles.coinFace} ${styles.coinBack}`}
                        style={{ '--coin-color': p2?.color }}
                    />
                </motion.div>

                <div className={styles.turnLabel}>TURN</div>

                {isGameRunning && (
                    <div className={styles.timerBadge} data-urgent={isUrgent}>
                        <Clock size={13} />
                        <span>
                            {isUnlimitedTurn ? '∞' : `${activeRemaining}s / ${activeTotal}s`}
                        </span>
                    </div>
                )}
            </div>

            {/* Player 1 & Player 2 Cards (Includes Wins, Streak & Cumulative Token Points) */}
            {players.map((player, idx) => {
                const isCurrent = isGameRunning && player.id === currentPlayer.id;
                const points = idx === 0 ? stats.p1Points : stats.p2Points;
                const playerWins = idx === 0 ? stats.wins : stats.losses;
                const currentStreak = idx === 0 ? (stats.p1Streak || 0) : (stats.p2Streak || 0);
                const bestStreak = idx === 0 ? (stats.p1BestStreak || 0) : (stats.p2BestStreak || 0);
                const isOnFire = currentStreak >= 2;

                return (
                    <div
                        key={player.id}
                        className={`c4-stat-block ${isCurrent ? 'is-active' : ''}`}
                    >
                        <div className={styles.playerHeader}>
                            <span
                                className={styles.playerSwatch}
                                style={{ '--swatch-color': player.color }}
                            />
                            <span className="c4-stat-value">{player.name}</span>
                            {player.isComputer && <Bot size={14} />}
                        </div>

                        <div className={styles.metricsList}>
                            <div className={styles.metricRow}>
                                <Award size={13} className={styles.winsIcon} />
                                <span>{playerWins} wins</span>
                            </div>

                            <div className={styles.metricRow}>
                                <Trophy size={13} className={styles.pointsIcon} />
                                <span>{points} cumulative pts</span>
                            </div>

                            <div className={styles.streakBadge} data-hot={isOnFire}>
                                <Flame size={13} className={styles.streakIcon} />
                                <span>
                                    {currentStreak} streak • best {bestStreak}
                                </span>
                            </div>
                        </div>
                    </div>
                );
            })}

            {/* Match Draws Summary Card */}
            <div className={`c4-stat-block ${styles.drawsCard}`}>
                <div className={styles.metricRow}>
                    <Handshake size={14} className={styles.drawsIcon} />
                    <span className={styles.drawsText}>
                        {stats.draws} {stats.draws === 1 ? 'draw' : 'draws'}
                    </span>
                </div>
            </div>
        </aside>
    );
}