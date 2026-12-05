import { useCallback, useEffect, useRef, useState } from 'react';
import { TIMER_CONFIG } from '../config/gameConfig.js';

export function useGameTimers({
                                  gameRef,
                                  gameState,
                                  isGameRunning,
                                  isReplaying,
                                  turnLimitSec = TIMER_CONFIG.TURN_LIMIT_SEC,
                                  aiThinkSec = TIMER_CONFIG.AI_THINK_SEC,
                                  replayIntervalSec = TIMER_CONFIG.REPLAY_INTERVAL_SEC,
                                  turnSecondsLeft,
                                  undoSecondsLeft,
                                  aiSecondsLeft,
                                  setTurnSecondsLeft,
                                  setUndoSecondsLeft,
                                  setAiSecondsLeft,
                                  setIsGameRunning,
                                  setIsReplaying,
                                  setGameState,
                                  syncGame,
                                  recordMatchEnd,
                                  sound,
                              }) {
    const [replayMove, setReplayMove] = useState(null);
    const replayIntervalRef = useRef(null);

    const stopReplay = useCallback(() => {
        if (replayIntervalRef.current) {
            window.clearInterval(replayIntervalRef.current);
            replayIntervalRef.current = null;
        }
        setIsReplaying(false);
        setReplayMove(null);
    }, [setIsReplaying]);

    useEffect(() => () => stopReplay(), [stopReplay]);

    // 1. Non-blocking Undo Window Countdown
    useEffect(() => {
        if (!isGameRunning || undoSecondsLeft <= 0) return undefined;
        const timer = window.setInterval(() => {
            setUndoSecondsLeft((prev) => Math.max(0, prev - 1));
        }, 1000);
        return () => window.clearInterval(timer);
    }, [isGameRunning, undoSecondsLeft, setUndoSecondsLeft]);

    // 2. Human Turn Tick (Pure state decrement)
    useEffect(() => {
        if (!isGameRunning || isReplaying || gameState.isGameOver) return undefined;
        if (gameState.currentPlayer.isComputer || turnSecondsLeft <= 0) return undefined;

        const timer = window.setInterval(() => {
            setTurnSecondsLeft((prev) => {
                if (prev > 1 && prev <= 4) sound?.playTick();
                return Math.max(0, prev - 1);
            });
        }, 1000);

        return () => window.clearInterval(timer);
    }, [
        isGameRunning,
        isReplaying,
        gameState.isGameOver,
        gameState.currentPlayer.id,
        gameState.currentPlayer.isComputer,
        turnSecondsLeft,
        setTurnSecondsLeft,
        sound,
    ]);

    // 3. Handle Human Timeout Immediately When turnSecondsLeft Hits 0
    useEffect(() => {
        if (!isGameRunning || isReplaying || gameState.isGameOver) return;
        if (gameState.currentPlayer.isComputer || turnSecondsLeft > 0) return;

        const game = gameRef.current;
        const timedOutName = game.getCurrentPlayer().name;
        game.switchTurn();
        game.statusMessage = `Time's up! ${timedOutName} ran out of time — turn passed to ${game.getCurrentPlayer().name}.`;
        setUndoSecondsLeft(0);
        sound?.playAlert();
        syncGame();

        if (game.getCurrentPlayer().isComputer) {
            setAiSecondsLeft(aiThinkSec);
        } else {
            setTurnSecondsLeft(turnLimitSec);
        }
    }, [
        isGameRunning,
        isReplaying,
        gameState.isGameOver,
        gameState.currentPlayer.isComputer,
        turnSecondsLeft,
        aiThinkSec,
        turnLimitSec,
        gameRef,
        setUndoSecondsLeft,
        setAiSecondsLeft,
        setTurnSecondsLeft,
        sound,
        syncGame,
    ]);

    // 4. AI Thinking Tick (Pure state decrement — never drops discs inside updater!)
    useEffect(() => {
        if (!isGameRunning || isReplaying || gameState.isGameOver) return undefined;
        if (!gameState.currentPlayer.isComputer || aiSecondsLeft <= 0) return undefined;

        const timer = window.setInterval(() => {
            setAiSecondsLeft((prev) => Math.max(0, prev - 1));
        }, 1000);

        return () => window.clearInterval(timer);
    }, [
        isGameRunning,
        isReplaying,
        gameState.isGameOver,
        gameState.currentPlayer.isComputer,
        aiSecondsLeft,
        setAiSecondsLeft,
    ]);

    // 5. Execute Single AI Drop Cleanly When aiSecondsLeft Hits 0
    useEffect(() => {
        if (!isGameRunning || isReplaying || gameState.isGameOver) return;
        if (!gameState.currentPlayer.isComputer || aiSecondsLeft > 0) return;

        const game = gameRef.current;
        const aiCol = game.getRandomValidColumn();
        if (aiCol !== -1 && game.dropDisc(aiCol)) {
            setUndoSecondsLeft(0);
            sound?.playDrop();
            if (game.isGameOver()) {
                sound?.playWin();
                recordMatchEnd(game);
                setIsGameRunning(false);
            } else {
                setTurnSecondsLeft(turnLimitSec);
            }
            syncGame();
        }
    }, [
        isGameRunning,
        isReplaying,
        gameState.isGameOver,
        gameState.currentPlayer.isComputer,
        aiSecondsLeft,
        turnLimitSec,
        gameRef,
        setUndoSecondsLeft,
        setTurnSecondsLeft,
        setIsGameRunning,
        recordMatchEnd,
        sound,
        syncGame,
    ]);

    // 6. Post-Game Replay Mode
    const startReplay = useCallback(() => {
        const game = gameRef.current;
        const history = game.moveHistory;
        if (!game.isGameOver() || history.length === 0) return;

        stopReplay();
        setIsReplaying(true);
        let step = 0;

        setGameState((prev) => ({
            ...prev,
            grid: Array.from({ length: prev.rows }, () => Array(prev.cols).fill(null)),
            statusMessage: `Replaying move 0 / ${history.length}...`,
        }));

        replayIntervalRef.current = window.setInterval(() => {
            if (step >= history.length) {
                stopReplay();
                syncGame();
                return;
            }

            const move = history[step];
            step += 1;
            const liveColor = game.players[move.playerIndex]?.color || move.color;

            sound?.playDrop();
            setReplayMove({
                row: move.row,
                col: move.col,
                moveNumber: `replay-${step}`,
            });

            setGameState((prev) => {
                const nextGrid = prev.grid.map((r) => [...r]);
                nextGrid[move.row][move.col] = liveColor;
                return {
                    ...prev,
                    grid: nextGrid,
                    statusMessage: `Replaying move ${step} / ${history.length}...`,
                };
            });
        }, replayIntervalSec * 1000);
    }, [gameRef, replayIntervalSec, stopReplay, setIsReplaying, setGameState, sound, syncGame]);

    return { startReplay, stopReplay, replayMove };
}