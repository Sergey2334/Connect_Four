import {lazy, Suspense, useState} from 'react';
import {Film, Undo2} from 'lucide-react';
import {useTheme} from '../../shared/hooks/useTheme.js';
import {useSound} from '../../shared/hooks/useSound.js';
import {useUwuMode} from '../../shared/hooks/useUwuMode.js';
import {useConnectFour} from './hooks/useConnectFour.js';

import {GameTitlePanel} from './components/GameTitlePanel.jsx';
import {StatsPanel} from './components/StatsPanel.jsx';
import {Board} from './components/Board.jsx';
import {SettingsPanel} from './components/SettingsPanel.jsx';

import './ConnectFour.css';

const ConfirmModal = lazy(() =>
    import('../../shared/ui/ConfirmModal.jsx').then((module) => ({
        default: module.ConfirmModal,
    }))
);

function uwuify(text) {
    return `${text
        .replace(/r|l/g, 'w')
        .replace(/R|L/g, 'W')
        .replace(/n([aeiou])/g, 'ny$1')
        .replace(/N([aeiou])/g, 'Ny$1')} UwU ✨`;
}

export function ConnectFourApp() {
    const {theme, toggleTheme} = useTheme('dark');
    const {isSoundEnabled, toggleSound, sound} = useSound(false);
    const {isUwu, toggleUwu} = useUwuMode();
    const {config, setConfig, gameState, activeLastMove, timers, stats, actions} =
        useConnectFour(sound);

    const [confirmType, setConfirmType] = useState(null);

    const handleConfirmAction = () => {
        if (confirmType === 'STATS') {
            actions.resetStats();
        } else if (confirmType === 'DEFAULTS') {
            setConfig.resetToDefaults();
        }
        setConfirmType(null);
    };

    const isUnlimitedUndo = config.undoWindowSec === 0;
    const canShowUndo =
        timers.isGameRunning &&
        !timers.isReplaying &&
        !gameState.isGameOver &&
        gameState.moveHistory.length > 0 &&
        (isUnlimitedUndo || timers.undoSecondsLeft > 0);

    const baseMessage =
        gameState.statusMessage ||
        (timers.aiSecondsLeft > 0
            ? `Computer (AI) is thinking... (${timers.aiSecondsLeft}s)`
            : timers.isGameRunning
                ? `${gameState.currentPlayer.name}'s turn — click any column to drop.`
                : 'Click any column or press Start Game to begin!');

    return (
        <div className="c4-cockpit-page">
            <div className="c4-cockpit-shell">
                <GameTitlePanel
                    theme={theme}
                    onToggleTheme={toggleTheme}
                    isSoundEnabled={isSoundEnabled}
                    onToggleSound={toggleSound}
                    isUwu={isUwu}
                    onToggleUwu={toggleUwu}
                />

                <main className="c4-cockpit-main">
                    <StatsPanel
                        gameState={gameState}
                        timers={timers}
                        stats={stats}
                        turnLimitSec={config.turnLimitSec}
                        aiThinkSec={config.aiThinkSec}
                        onResetStats={() => setConfirmType('STATS')}
                    />

                    <Board
                        rows={gameState.rows}
                        cols={gameState.cols}
                        grid={gameState.grid}
                        boardColor={config.boardColor}
                        activeColor={gameState.currentPlayer.color}
                        canPlay={
                            !gameState.isGameOver &&
                            !timers.isReplaying &&
                            !gameState.currentPlayer.isComputer
                        }
                        lastMove={activeLastMove}
                        winningCells={gameState.winningCells}
                        isReplaying={timers.isReplaying}
                        onColumnClick={actions.handleColumnClick}
                    />

                    <SettingsPanel
                        rows={config.rows}
                        cols={config.cols}
                        mode={config.mode}
                        p1Name={config.p1Name}
                        p2Name={config.p2Name}
                        p1Color={config.p1Color}
                        p2Color={config.p2Color}
                        boardColor={config.boardColor}
                        turnLimitSec={config.turnLimitSec}
                        undoWindowSec={config.undoWindowSec}
                        aiThinkSec={config.aiThinkSec}
                        replayIntervalSec={config.replayIntervalSec}
                        isGameRunning={timers.isGameRunning}
                        onChangeRows={setConfig.setRows}
                        onChangeCols={setConfig.setCols}
                        onChangeMode={setConfig.setMode}
                        onChangeP1Name={setConfig.setP1Name}
                        onChangeP2Name={setConfig.setP2Name}
                        onChangeP1Color={setConfig.setP1Color}
                        onChangeP2Color={setConfig.setP2Color}
                        onChangeBoardColor={setConfig.setBoardColor}
                        onChangeTurnLimitSec={setConfig.setTurnLimitSec}
                        onChangeUndoWindowSec={setConfig.setUndoWindowSec}
                        onChangeAiThinkSec={setConfig.setAiThinkSec}
                        onChangeReplayIntervalSec={setConfig.setReplayIntervalSec}
                        onResetDefaults={() => setConfirmType('DEFAULTS')}
                        onStartGame={actions.startGame}
                        onResetGame={actions.resetGame}
                    />
                </main>

                <div className="ticks"/>

                <footer className="c4-bottom-dock">
                    <div className="c4-messages-box">
                        <span className="c4-stat-label">Game Messages</span>
                        <p className="c4-stat-value">
                            {isUwu ? uwuify(baseMessage) : baseMessage}
                        </p>
                    </div>

                    <div className="c4-dock-actions">
                        {canShowUndo && (
                            <button
                                type="button"
                                className="counter"
                                onClick={actions.handleUndo}
                            >
                                <Undo2 size={15}/>
                                <span>
                                    Undo Last Move ({isUnlimitedUndo ? '∞' : `${timers.undoSecondsLeft}s`})
                                </span>
                            </button>
                        )}

                        {gameState.isGameOver && !timers.isReplaying && (
                            <button
                                type="button"
                                className="counter"
                                onClick={actions.startReplay}
                            >
                                <Film size={15}/>
                                <span>Watch Replay ({config.replayIntervalSec}s/step)</span>
                            </button>
                        )}
                    </div>
                </footer>
            </div>

            {confirmType !== null && (
                <Suspense fallback={null}>
                    <ConfirmModal
                        isOpen
                        title={confirmType === 'STATS' ? 'Reset Statistics?' : 'Reset to Defaults?'}
                        message={
                            confirmType === 'STATS'
                                ? 'This will permanently clear all saved wins and cumulative player points.'
                                : 'This will restore board size, names, colors, and timers back to their default settings.'
                        }
                        confirmLabel={confirmType === 'STATS' ? 'Reset Stats' : 'Restore Defaults'}
                        isDanger={confirmType === 'STATS'}
                        onConfirm={handleConfirmAction}
                        onCancel={() => setConfirmType(null)}
                    />
                </Suspense>
            )}
        </div>
    );
}