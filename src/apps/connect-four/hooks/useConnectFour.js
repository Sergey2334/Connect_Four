import { useCallback, useRef, useState } from 'react';
import {
    BOARD_CONSTRAINTS,
    GAME_MODE,
    PLAYER_COLORS,
    TIMER_CONFIG,
} from '../config/gameConfig.js';
import { ConnectFourGame } from '../models/ConnectFourGame.js';
import { StatsStorage } from '../services/StatsStorage.js';
import { useGameTimers } from './useGameTimers.js';

export function useConnectFour(sound = null) {
    const [rows, setRowsState] = useState(BOARD_CONSTRAINTS.DEFAULT_ROWS);
    const [cols, setColsState] = useState(BOARD_CONSTRAINTS.DEFAULT_COLS);
    const [mode, setModeState] = useState(GAME_MODE.PVP);
    const [p1Name, setP1Name] = useState('Player 1');
    const [p2Name, setP2Name] = useState('Player 2');
    const [p1Color, setP1Color] = useState(PLAYER_COLORS[0].hex);
    const [p2Color, setP2Color] = useState(PLAYER_COLORS[1].hex);
    const [boardColor, setBoardColor] = useState('var(--code-bg)');

    // Configurable Timer Settings (Defaults match assignment specs: 10s, 5s, 3s, 2s)
    const [turnLimitSec, setTurnLimitSec] = useState(TIMER_CONFIG.TURN_LIMIT_SEC);
    const [undoWindowSec, setUndoWindowSec] = useState(TIMER_CONFIG.UNDO_WINDOW_SEC);
    const [aiThinkSec, setAiThinkSec] = useState(TIMER_CONFIG.AI_THINK_SEC);
    const [replayIntervalSec, setReplayIntervalSec] = useState(TIMER_CONFIG.REPLAY_INTERVAL_SEC);

    const [isGameRunning, setIsGameRunning] = useState(false);
    const [turnSecondsLeft, setTurnSecondsLeft] = useState(TIMER_CONFIG.TURN_LIMIT_SEC);
    const [undoSecondsLeft, setUndoSecondsLeft] = useState(0);
    const [aiSecondsLeft, setAiSecondsLeft] = useState(0);
    const [isReplaying, setIsReplaying] = useState(false);
    const [stats, setStats] = useState(() => StatsStorage.load());

    const gameRef = useRef(null);
    if (!gameRef.current) {
        gameRef.current = new ConnectFourGame(rows, cols, [
            { id: 'P1', name: p1Name, color: p1Color, isComputer: false },
            { id: 'P2', name: p2Name, color: p2Color, isComputer: false },
        ]);
    }

    const [gameState, setGameState] = useState(() => gameRef.current.getStateSnapshot());

    const syncGame = useCallback(() => {
        const snap = gameRef.current.getStateSnapshot();
        setGameState((prev) =>
            isReplaying
                ? { ...snap, grid: prev.grid, statusMessage: prev.statusMessage }
                : snap
        );
    }, [isReplaying]);

    const setRows = useCallback(
        (newRows) => {
            setRowsState(newRows);
            if (!isGameRunning && !isReplaying) {
                gameRef.current = new ConnectFourGame(newRows, cols, gameRef.current.players);
                setGameState(gameRef.current.getStateSnapshot());
            }
        },
        [cols, isGameRunning, isReplaying]
    );

    const setCols = useCallback(
        (newCols) => {
            setColsState(newCols);
            if (!isGameRunning && !isReplaying) {
                gameRef.current = new ConnectFourGame(rows, newCols, gameRef.current.players);
                setGameState(gameRef.current.getStateSnapshot());
            }
        },
        [rows, isGameRunning, isReplaying]
    );

    const setMode = useCallback(
        (newMode) => {
            setModeState(newMode);
            if (!isGameRunning && !isReplaying) {
                gameRef.current = new ConnectFourGame(rows, cols, [
                    { id: 'P1', name: p1Name.trim() || 'Player 1', color: p1Color, isComputer: false },
                    {
                        id: 'P2',
                        name: newMode === GAME_MODE.PVE ? 'Computer (AI)' : p2Name.trim() || 'Player 2',
                        color: p2Color,
                        isComputer: newMode === GAME_MODE.PVE,
                    },
                ]);
                setGameState(gameRef.current.getStateSnapshot());
            }
        },
        [isGameRunning, isReplaying, p1Name, p2Name, p1Color, p2Color, rows, cols]
    );

    const recolorReplayGrid = useCallback((oldColor, newColor) => {
        setGameState((prev) => ({
            ...prev,
            grid: prev.grid.map((row) =>
                row.map((cell) => (cell === oldColor ? newColor : cell))
            ),
        }));
    }, []);

    const resetToDefaults = useCallback(() => {
        const dRows = BOARD_CONSTRAINTS.DEFAULT_ROWS;
        const dCols = BOARD_CONSTRAINTS.DEFAULT_COLS;
        const dP1Color = PLAYER_COLORS[0].hex;
        const dP2Color = PLAYER_COLORS[1].hex;

        const prevP1Color = gameRef.current.players[0]?.color;
        const prevP2Color = gameRef.current.players[1]?.color;

        setP1Name('Player 1');
        setP2Name('Player 2');
        setP1Color(dP1Color);
        setP2Color(dP2Color);
        setBoardColor('var(--code-bg)');

        setTurnLimitSec(TIMER_CONFIG.TURN_LIMIT_SEC);
        setUndoWindowSec(TIMER_CONFIG.UNDO_WINDOW_SEC);
        setAiThinkSec(TIMER_CONFIG.AI_THINK_SEC);
        setReplayIntervalSec(TIMER_CONFIG.REPLAY_INTERVAL_SEC);

        gameRef.current.updatePlayer(0, { name: 'Player 1', color: dP1Color });
        gameRef.current.updatePlayer(1, {
            name: mode === GAME_MODE.PVE ? 'Computer (AI)' : 'Player 2',
            color: dP2Color,
        });

        if (isReplaying) {
            if (prevP1Color && prevP1Color !== dP1Color) recolorReplayGrid(prevP1Color, dP1Color);
            if (prevP2Color && prevP2Color !== dP2Color) recolorReplayGrid(prevP2Color, dP2Color);
            return;
        }

        if (!isGameRunning && gameRef.current.moveHistory.length === 0) {
            setRowsState(dRows);
            setColsState(dCols);
            setModeState(GAME_MODE.PVP);
            gameRef.current = new ConnectFourGame(dRows, dCols, [
                { id: 'P1', name: 'Player 1', color: dP1Color, isComputer: false },
                { id: 'P2', name: 'Player 2', color: dP2Color, isComputer: false },
            ]);
        }
        setGameState(gameRef.current.getStateSnapshot());
    }, [isGameRunning, isReplaying, mode, recolorReplayGrid]);

    const updateP1Name = useCallback(
        (name) => {
            setP1Name(name);
            gameRef.current.updatePlayer(0, { name: name || 'Player 1' });
            syncGame();
        },
        [syncGame]
    );

    const updateP2Name = useCallback(
        (name) => {
            setP2Name(name);
            gameRef.current.updatePlayer(1, { name: name || 'Player 2' });
            syncGame();
        },
        [syncGame]
    );

    const updateP1Color = useCallback(
        (color) => {
            if (color === p2Color) return;
            const oldColor = p1Color;
            setP1Color(color);
            gameRef.current.updatePlayer(0, { color });
            if (isReplaying) {
                recolorReplayGrid(oldColor, color);
            } else {
                setGameState(gameRef.current.getStateSnapshot());
            }
        },
        [p1Color, p2Color, isReplaying, recolorReplayGrid]
    );

    const updateP2Color = useCallback(
        (color) => {
            if (color === p1Color) return;
            const oldColor = p2Color;
            setP2Color(color);
            gameRef.current.updatePlayer(1, { color });
            if (isReplaying) {
                recolorReplayGrid(oldColor, color);
            } else {
                setGameState(gameRef.current.getStateSnapshot());
            }
        },
        [p1Color, p2Color, isReplaying, recolorReplayGrid]
    );

    const recordMatchEnd = useCallback((finishedGame) => {
        const p1Discs = finishedGame.countDiscsByColor(finishedGame.players[0].color);
        const p2Discs = finishedGame.countDiscsByColor(finishedGame.players[1].color);

        setStats((prev) => {
            const updated = {
                p1Points: prev.p1Points + p1Discs,
                p2Points: prev.p2Points + p2Discs,
                wins: prev.wins + (finishedGame.winner?.id === 'P1' ? 1 : 0),
                losses: prev.losses + (finishedGame.winner?.id === 'P2' ? 1 : 0),
                draws: prev.draws + (finishedGame.isDraw ? 1 : 0),
            };
            StatsStorage.save(updated);
            return updated;
        });
    }, []);

    const { startReplay, stopReplay, replayMove } = useGameTimers({
        gameRef,
        gameState,
        isGameRunning,
        isReplaying,
        turnLimitSec,
        aiThinkSec,
        replayIntervalSec,
        turnSecondsLeft,
        undoSecondsLeft,
        aiSecondsLeft,
        setTurnSecondsLeft,
        setUndoSecondsLeft,
        setAiSecondsLeft,
        setIsGameRunning,
        setIsReplaying,
        setGameState,
        syncGame: () => setGameState(gameRef.current.getStateSnapshot()),
        recordMatchEnd,
        sound,
    });

    const startGame = useCallback(() => {
        stopReplay();
        gameRef.current = new ConnectFourGame(rows, cols, [
            { id: 'P1', name: p1Name.trim() || 'Player 1', color: p1Color, isComputer: false },
            {
                id: 'P2',
                name: mode === GAME_MODE.PVE ? 'Computer (AI)' : p2Name.trim() || 'Player 2',
                color: p2Color,
                isComputer: mode === GAME_MODE.PVE,
            },
        ]);
        setIsGameRunning(true);
        setUndoSecondsLeft(0);
        setAiSecondsLeft(0);
        setTurnSecondsLeft(turnLimitSec);
        setGameState(gameRef.current.getStateSnapshot());
    }, [stopReplay, rows, cols, mode, p1Name, p2Name, p1Color, p2Color, turnLimitSec]);

    const resetGame = useCallback(() => {
        stopReplay();
        gameRef.current = new ConnectFourGame(rows, cols, [
            { id: 'P1', name: p1Name.trim() || 'Player 1', color: p1Color, isComputer: false },
            {
                id: 'P2',
                name: mode === GAME_MODE.PVE ? 'Computer (AI)' : p2Name.trim() || 'Player 2',
                color: p2Color,
                isComputer: mode === GAME_MODE.PVE,
            },
        ]);
        setIsGameRunning(false);
        setUndoSecondsLeft(0);
        setAiSecondsLeft(0);
        setTurnSecondsLeft(turnLimitSec);
        setGameState(gameRef.current.getStateSnapshot());
    }, [stopReplay, rows, cols, mode, p1Name, p2Name, p1Color, p2Color, turnLimitSec]);

    const handleColumnClick = useCallback(
        (colIndex) => {
            const game = gameRef.current;
            if (!isGameRunning || isReplaying || game.isGameOver()) return;
            if (game.getCurrentPlayer().isComputer) return;
            if (!game.dropDisc(colIndex)) return;

            sound?.playDrop();
            if (game.statusMessage.startsWith('Missed win')) sound?.playAlert();

            if (game.isGameOver()) {
                sound?.playWin();
                recordMatchEnd(game);
                setIsGameRunning(false);
                setUndoSecondsLeft(0);
            } else {
                setUndoSecondsLeft(undoWindowSec);
                if (game.getCurrentPlayer().isComputer) {
                    setAiSecondsLeft(aiThinkSec);
                } else {
                    setTurnSecondsLeft(turnLimitSec);
                }
            }
            setGameState(game.getStateSnapshot());
        },
        [isGameRunning, isReplaying, sound, recordMatchEnd, undoWindowSec, aiThinkSec, turnLimitSec]
    );
    const handleUndo = useCallback(() => {
        const game = gameRef.current;
        if (undoSecondsLeft <= 0 || game.isGameOver()) return;
        if (game.undoLastMove()) {
            sound?.playUndo();
            setUndoSecondsLeft(0);
            setAiSecondsLeft(0);
            setTurnSecondsLeft(turnLimitSec);
            setGameState(game.getStateSnapshot());
        }
    }, [undoSecondsLeft, sound, turnLimitSec]);
    const resetStats = useCallback(() => setStats(StatsStorage.clear()), []);
    const activeLastMove = isReplaying
        ? replayMove
        : gameState.moveHistory.length > 0
            ? {
                ...gameState.moveHistory[gameState.moveHistory.length - 1],
                moveNumber: gameState.moveHistory.length,
            }
            : null;
    return {
        config: {
            rows,
            cols,
            mode,
            p1Name,
            p2Name,
            p1Color,
            p2Color,
            boardColor,
            turnLimitSec,
            undoWindowSec,
            aiThinkSec,
            replayIntervalSec,
        },
        setConfig: {
            setRows,
            setCols,
            setMode,
            setP1Name: updateP1Name,
            setP2Name: updateP2Name,
            setP1Color: updateP1Color,
            setP2Color: updateP2Color,
            setBoardColor,
            setTurnLimitSec,
            setUndoWindowSec,
            setAiThinkSec,
            setReplayIntervalSec,
            resetToDefaults,
        },
        gameState,
        activeLastMove,
        timers: { isGameRunning, turnSecondsLeft, undoSecondsLeft, aiSecondsLeft, isReplaying },
        stats,
        actions: { startGame, resetGame, handleColumnClick, handleUndo, startReplay, resetStats },
    };
}