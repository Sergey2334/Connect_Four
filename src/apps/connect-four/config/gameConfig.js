/**
 * Single Source of Truth for Connect Four rules, timers, constraints, colors, and UI copy.
 * Strictly frozen to guarantee runtime immutability.
 */

export const GAME_STATUS = Object.freeze({
    SETUP: 'SETUP',
    PLAYING: 'PLAYING',
    ANIMATING_DROP: 'ANIMATING_DROP',
    UNDO_WINDOW: 'UNDO_WINDOW',
    AI_THINKING: 'AI_THINKING',
    GAME_OVER: 'GAME_OVER',
    REPLAYING: 'REPLAYING',
});

export const GAME_MODE = Object.freeze({
    PVP: 'PVP', // Human vs Human
    PVE: 'PVE', // Human vs Computer
});

export const AI_DIFFICULTY = Object.freeze({
    RANDOM: 'RANDOM', // Standard random valid column (Feature 3)
    SMART: 'SMART',   // Tactical win/block/center heuristic
});

export const BOARD_CONSTRAINTS = Object.freeze({
    DEFAULT_ROWS: 6,
    DEFAULT_COLS: 7,
    MIN_ROWS: 4,
    MAX_ROWS: 10,
    MIN_COLS: 4,
    MAX_COLS: 12,
    CONNECT_TARGET: 4,
});

export const TIMER_CONFIG = Object.freeze({
    TURN_LIMIT_SEC: 10,       // Feature 6: 10-second turn limit
    UNDO_WINDOW_SEC: 5,       // Feature 1: 5-second undo window after move
    AI_THINK_SEC: 3,          // Feature 3: 3-second computer thinking delay
    REPLAY_INTERVAL_SEC: 2,   // Feature 5: 2-second interval between replay moves
    DROP_ANIMATION_MS: 380,   // Feature 8: Smooth token drop lock duration
    TICK_INTERVAL_MS: 1000,
});

export const BOARD_THEME_COLORS = [
    { id: 'default', label: 'Theme Default', value: 'var(--code-bg)' },
    { id: 'classic-blue', label: 'Classic Blue', value: '#1d4ed8' },
    { id: 'royal-purple', label: 'Royal Purple', value: '#581c87' },
    { id: 'emerald-dark', label: 'Deep Emerald', value: '#065f46' },
];

export const PLAYER_COLORS = Object.freeze([
    { id: 'crimson', label: 'Crimson Red', hex: '#ef4444', glow: 'rgba(239, 68, 68, 0.45)' },
    { id: 'amber', label: 'Solar Gold', hex: '#f59e0b', glow: 'rgba(245, 158, 11, 0.45)' },
    { id: 'emerald', label: 'Emerald Green', hex: '#10b981', glow: 'rgba(16, 185, 129, 0.45)' },
    { id: 'azure', label: 'Electric Blue', hex: '#3b82f6', glow: 'rgba(59, 130, 246, 0.45)' },
    { id: 'violet', label: 'Royal Violet', hex: '#8b5cf6', glow: 'rgba(139, 92, 246, 0.45)' },
    { id: 'rose', label: 'Neon Pink', hex: '#ec4899', glow: 'rgba(236, 72, 153, 0.45)' },
]);

export const STORAGE_KEYS = Object.freeze({
    PLAYER_STATS: 'connect_four_cumulative_stats_v1',
    MATCH_RECORD: 'connect_four_match_record_v1',
});

export const DEFAULT_PLAYERS = Object.freeze({
    PLAYER_1: {
        id: 'P1',
        defaultName: 'Player 1',
        defaultColorId: 'crimson',
    },
    PLAYER_2: {
        id: 'P2',
        defaultName: 'Player 2',
        computerName: 'Computer (AI)',
        defaultColorId: 'amber',
    },
});

export const DEFAULT_FEATURE_TOGGLES = Object.freeze({
    isUndoEnabled: true,
    isAnimationEnabled: true,
    isBlunderAlertEnabled: true,
    isLogsEnabled: true,
});

export const UI_LABELS = Object.freeze({
    APP_TITLE: 'Connect Four',
    APP_SUBTITLE: 'React · OOP Engine',
    MISSED_WIN_ALERT: (playerName, cols) =>
        `Blunder! ${playerName} missed a winning move in column${cols.length > 1 ? 's' : ''}: ${cols.map((c) => c + 1).join(', ')}.`,
    TIMEOUT_ALERT: (playerName) =>
        `Time's up! ${playerName} ran out of time-turn passed automatically.`,
});