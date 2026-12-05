import { useCallback, useState } from 'react';
import {
    BOARD_CONSTRAINTS,
    GAME_MODE,
    PLAYER_COLORS,
    TIMER_CONFIG,
} from '../config/gameConfig.js';
import { ConnectFourGame } from '../models/ConnectFourGame.js';

export function useGameConfig({ gameRef, isGameRunning, isReplaying, setGameState }) {
    const [rows, setRowsState] = useState(BOARD_CONSTRAINTS.DEFAULT_ROWS);
    const [cols, setColsState] = useState(BOARD_CONSTRAINTS.DEFAULT_COLS);
    const [mode, setModeState] = useState(GAME_MODE.PVP);
    const [p1Name, setP1Name] = useState('Player 1');
    const [p2Name, setP2Name] = useState('Player 2');
    const [p1Color, setP1Color] = useState(PLAYER_COLORS[0].hex);
    const [p2Color, setP2Color] = useState(PLAYER_COLORS[1].hex);
    const [boardColor, setBoardColor] = useState('var(--code-bg)');

    const [turnLimitSec, setTurnLimitSec] = useState(TIMER_CONFIG.TURN_LIMIT_SEC);
    const [undoWindowSec, setUndoWindowSec] = useState(TIMER_CONFIG.UNDO_WINDOW_SEC);
    const [aiThinkSec, setAiThinkSec] = useState(TIMER_CONFIG.AI_THINK_SEC);
    const [replayIntervalSec, setReplayIntervalSec] = useState(TIMER_CONFIG.REPLAY_INTERVAL_SEC);

    const buildPlayersList = useCallback(
        (targetMode = mode) => [
            { id: 'P1', name: p1Name.trim() || 'Player 1', color: p1Color, isComputer: false },
            {
                id: 'P2',
                name: targetMode === GAME_MODE.PVE ? 'Computer (AI)' : p2Name.trim() || 'Player 2',
                color: p2Color,
                isComputer: targetMode === GAME_MODE.PVE,
            },
        ],
        [mode, p1Name, p2Name, p1Color, p2Color]
    );

    const syncSnapshot = useCallback(() => {
        const snap = gameRef.current.getStateSnapshot();
        setGameState((prev) =>
            isReplaying ? { ...snap, grid: prev.grid, statusMessage: prev.statusMessage } : snap
        );
    }, [gameRef, isReplaying, setGameState]);

    const recolorReplayGrid = useCallback(
        (oldColor, newColor) => {
            setGameState((prev) => ({
                ...prev,
                grid: prev.grid.map((r) => r.map((cell) => (cell === oldColor ? newColor : cell))),
            }));
        },
        [setGameState]
    );

    const setRows = useCallback(
        (newRows) => {
            setRowsState(newRows);
            if (!isGameRunning && !isReplaying) {
                gameRef.current = new ConnectFourGame(newRows, cols, gameRef.current.players);
                setGameState(gameRef.current.getStateSnapshot());
            }
        },
        [cols, gameRef, isGameRunning, isReplaying, setGameState]
    );

    const setCols = useCallback(
        (newCols) => {
            setColsState(newCols);
            if (!isGameRunning && !isReplaying) {
                gameRef.current = new ConnectFourGame(rows, newCols, gameRef.current.players);
                setGameState(gameRef.current.getStateSnapshot());
            }
        },
        [rows, gameRef, isGameRunning, isReplaying, setGameState]
    );

    const setMode = useCallback(
        (newMode) => {
            setModeState(newMode);
            if (!isGameRunning && !isReplaying) {
                gameRef.current = new ConnectFourGame(rows, cols, buildPlayersList(newMode));
                setGameState(gameRef.current.getStateSnapshot());
            }
        },
        [isGameRunning, isReplaying, rows, cols, buildPlayersList, gameRef, setGameState]
    );

    const updateP1Name = useCallback(
        (name) => {
            setP1Name(name);
            gameRef.current.updatePlayer(0, { name: name || 'Player 1' });
            syncSnapshot();
        },
        [gameRef, syncSnapshot]
    );

    const updateP2Name = useCallback(
        (name) => {
            setP2Name(name);
            gameRef.current.updatePlayer(1, { name: name || 'Player 2' });
            syncSnapshot();
        },
        [gameRef, syncSnapshot]
    );

    const updateP1Color = useCallback(
        (color) => {
            if (color === p2Color) return;
            const oldColor = p1Color;
            setP1Color(color);
            gameRef.current.updatePlayer(0, { color });
            if (isReplaying) recolorReplayGrid(oldColor, color);
            else setGameState(gameRef.current.getStateSnapshot());
        },
        [p1Color, p2Color, isReplaying, recolorReplayGrid, gameRef, setGameState]
    );

    const updateP2Color = useCallback(
        (color) => {
            if (color === p1Color) return;
            const oldColor = p2Color;
            setP2Color(color);
            gameRef.current.updatePlayer(1, { color });
            if (isReplaying) recolorReplayGrid(oldColor, color);
            else setGameState(gameRef.current.getStateSnapshot());
        },
        [p1Color, p2Color, isReplaying, recolorReplayGrid, gameRef, setGameState]
    );

    const resetToDefaults = useCallback(() => {
        const dRows = BOARD_CONSTRAINTS.DEFAULT_ROWS;
        const dCols = BOARD_CONSTRAINTS.DEFAULT_COLS;
        const dP1Color = PLAYER_COLORS[0].hex;
        const dP2Color = PLAYER_COLORS[1].hex;
        const prevP1 = gameRef.current.players[0]?.color;
        const prevP2 = gameRef.current.players[1]?.color;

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
            if (prevP1 && prevP1 !== dP1Color) recolorReplayGrid(prevP1, dP1Color);
            if (prevP2 && prevP2 !== dP2Color) recolorReplayGrid(prevP2, dP2Color);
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
    }, [gameRef, isGameRunning, isReplaying, mode, recolorReplayGrid, setGameState]);

    return {
        config: {
            rows, cols, mode, p1Name, p2Name, p1Color, p2Color, boardColor,
            turnLimitSec, undoWindowSec, aiThinkSec, replayIntervalSec,
        },
        setConfig: {
            setRows, setCols, setMode,
            setP1Name: updateP1Name, setP2Name: updateP2Name,
            setP1Color: updateP1Color, setP2Color: updateP2Color,
            setBoardColor, setTurnLimitSec, setUndoWindowSec,
            setAiThinkSec, setReplayIntervalSec, resetToDefaults,
        },
        buildPlayersList,
    };
}