import {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {BOARD_CONSTRAINTS, PLAYER_COLORS, TIMER_CONFIG} from '../config/gameConfig.js';
import {ConnectFourGame} from '../models/ConnectFourGame.js';
import {StatsStorage} from '../services/StatsStorage.js';
import {useGameConfig} from './useGameConfig.js';
import {useGameTimers} from './useGameTimers.js';

export function useConnectFour(sound = null) {
    const [isGameRunning, setIsGameRunning] = useState(false);
    const [turnSecondsLeft, setTurnSecondsLeft] = useState(TIMER_CONFIG.TURN_LIMIT_SEC);
    const [undoSecondsLeft, setUndoSecondsLeft] = useState(0);
    const [aiSecondsLeft, setAiSecondsLeft] = useState(0);
    const [isReplaying, setIsReplaying] = useState(false);
    const [stats, setStats] = useState(() => StatsStorage.load());

    const gameRef = useRef(null);
    if (!gameRef.current) {
        gameRef.current = new ConnectFourGame(
            BOARD_CONSTRAINTS.DEFAULT_ROWS,
            BOARD_CONSTRAINTS.DEFAULT_COLS,
            [
                {id: 'P1', name: 'Player 1', color: PLAYER_COLORS[0].hex, isComputer: false},
                {id: 'P2', name: 'Player 2', color: PLAYER_COLORS[1].hex, isComputer: false},
            ]
        );
    }

    const [gameState, setGameState] = useState(() => gameRef.current.getStateSnapshot());

    const {config, setConfig: rawSetConfig, buildPlayersList} = useGameConfig({
        gameRef,
        isGameRunning,
        isReplaying,
        setGameState,
    });

    // Keep live turn countdown synced when user switches Turn slider to/from Unlimited
    useEffect(() => {
        setTurnSecondsLeft(config.turnLimitSec);
    }, [config.turnLimitSec]);

    const recordMatchEnd = useCallback((finishedGame) => {
        const p1Discs = finishedGame.countDiscsByColor(finishedGame.players[0].color);
        const p2Discs = finishedGame.countDiscsByColor(finishedGame.players[1].color);
        const isP1Win = finishedGame.winner?.id === 'P1';
        const isP2Win = finishedGame.winner?.id === 'P2';

        setStats((prev) => {
            const nextP1Streak = isP1Win
                ? (prev.p1Streak || 0) + 1
                : isP2Win
                    ? 0
                    : prev.p1Streak || 0;

            const nextP2Streak = isP2Win
                ? (prev.p2Streak || 0) + 1
                : isP1Win
                    ? 0
                    : prev.p2Streak || 0;

            const updated = {
                p1Points: prev.p1Points + p1Discs,
                p2Points: prev.p2Points + p2Discs,
                wins: prev.wins + (isP1Win ? 1 : 0),
                losses: prev.losses + (isP2Win ? 1 : 0),
                draws: prev.draws + (finishedGame.isDraw ? 1 : 0),
                p1Streak: nextP1Streak,
                p1BestStreak: Math.max(prev.p1BestStreak || 0, nextP1Streak),
                p2Streak: nextP2Streak,
                p2BestStreak: Math.max(prev.p2BestStreak || 0, nextP2Streak),
            };
            StatsStorage.save(updated);
            return updated;
        });
    }, []);

    const {startReplay, stopReplay, replayMove} = useGameTimers({
        gameRef,
        gameState,
        isGameRunning,
        isReplaying,
        aiDifficulty: config.aiDifficulty,
        turnLimitSec: config.turnLimitSec,
        undoWindowSec: config.undoWindowSec,
        aiThinkSec: config.aiThinkSec,
        replayIntervalSec: config.replayIntervalSec,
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

    const handleResetToDefaults = useCallback(() => {
        stopReplay();
        setIsGameRunning(false);
        setUndoSecondsLeft(0);
        setAiSecondsLeft(0);
        setTurnSecondsLeft(TIMER_CONFIG.TURN_LIMIT_SEC);
        rawSetConfig.resetToDefaults();
    }, [stopReplay, rawSetConfig]);

    const setConfig = useMemo(
        () => ({
            ...rawSetConfig,
            resetToDefaults: handleResetToDefaults,
        }),
        [rawSetConfig, handleResetToDefaults]
    );

    const startGame = useCallback(() => {
        stopReplay();
        gameRef.current = new ConnectFourGame(config.rows, config.cols, buildPlayersList());
        setIsGameRunning(true);
        setUndoSecondsLeft(0);
        setAiSecondsLeft(0);
        setTurnSecondsLeft(config.turnLimitSec);
        setGameState(gameRef.current.getStateSnapshot());
    }, [stopReplay, config.rows, config.cols, config.turnLimitSec, buildPlayersList]);

    const resetGame = useCallback(() => {
        stopReplay();
        gameRef.current = new ConnectFourGame(config.rows, config.cols, buildPlayersList());
        setIsGameRunning(false);
        setUndoSecondsLeft(0);
        setAiSecondsLeft(0);
        setTurnSecondsLeft(config.turnLimitSec);
        setGameState(gameRef.current.getStateSnapshot());
    }, [stopReplay, config.rows, config.cols, config.turnLimitSec, buildPlayersList]);

    const handleColumnClick = useCallback(
        (colIndex) => {
            if (isReplaying) return;
            let game = gameRef.current;
            if (game.isGameOver()) return;

            if (!isGameRunning) {
                game = new ConnectFourGame(config.rows, config.cols, buildPlayersList());
                gameRef.current = game;
                setIsGameRunning(true);
            }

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
                setUndoSecondsLeft(config.undoWindowSec);
                if (game.getCurrentPlayer().isComputer) {
                    setAiSecondsLeft(config.aiThinkSec);
                } else {
                    setTurnSecondsLeft(config.turnLimitSec);
                }
            }
            setGameState(game.getStateSnapshot());
        },
        [isReplaying, isGameRunning, config, buildPlayersList, sound, recordMatchEnd]
    );

    const handleUndo = useCallback(() => {
        const game = gameRef.current;
        const canUnlimitedUndo = config.undoWindowSec === 0 && game.moveHistory.length > 0;
        if ((!canUnlimitedUndo && undoSecondsLeft <= 0) || game.isGameOver()) return;

        if (game.undoLastMove()) {
            sound?.playUndo();
            setUndoSecondsLeft(0);
            setAiSecondsLeft(0);
            setTurnSecondsLeft(config.turnLimitSec);
            setGameState(gameRef.current.getStateSnapshot());
        }
    }, [config.undoWindowSec, undoSecondsLeft, sound, config.turnLimitSec]);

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
        config,
        setConfig,
        gameState,
        activeLastMove,
        timers: {isGameRunning, turnSecondsLeft, undoSecondsLeft, aiSecondsLeft, isReplaying},
        stats,
        actions: {startGame, resetGame, handleColumnClick, handleUndo, startReplay, resetStats},
    };
}