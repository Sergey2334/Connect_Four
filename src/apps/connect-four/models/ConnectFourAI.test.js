import { describe, it, expect, beforeEach } from 'vitest';
import { ConnectFourGame } from './ConnectFourGame.js';
import { ConnectFourAI } from './ConnectFourAI.js';
import { BOARD_CONSTRAINTS } from '../config/gameConfig.js';

describe('ConnectFourAI Engine', () => {
    let game;
    const mockPlayers = [
        { id: 'P1', name: 'Human', color: '#ef4444', isComputer: false },
        { id: 'P2', name: 'Computer (AI)', color: '#f59e0b', isComputer: true },
    ];

    beforeEach(() => {
        game = new ConnectFourGame(
            BOARD_CONSTRAINTS.DEFAULT_ROWS,
            BOARD_CONSTRAINTS.DEFAULT_COLS,
            mockPlayers.map((p) => ({ ...p }))
        );
    });

    describe('Opening & Positional Strategy', () => {
        it('prefers the center column on an empty standard board', () => {
            game.switchTurn(); // Set current player to Computer (AI)
            const chosenCol = ConnectFourAI.getBestMove(game, 'hard');
            expect(chosenCol).toBe(3);
        });

        it('does not mutate the live game grid or turn state while searching', () => {
            game.dropDisc(2); // Human plays col 2
            const snapshotBefore = game.getStateSnapshot();

            ConnectFourAI.getBestMove(game, 'hard');

            expect(game.grid).toEqual(snapshotBefore.grid);
            expect(game.getCurrentPlayer().id).toBe(snapshotBefore.currentPlayer.id);
            expect(game.moveHistory).toHaveLength(1);
        });
    });

    describe('Tactical Win & Block Detection', () => {
        it('takes an immediate horizontal winning move when available', () => {
            game.dropDisc(6); // Human (filler)
            game.dropDisc(0); // AI
            game.dropDisc(6); // Human (filler)
            game.dropDisc(1); // AI
            game.dropDisc(5); // Human (filler)
            game.dropDisc(2); // AI
            game.dropDisc(5); // Human (filler)

            // AI's turn: col 3 completes 4-in-a-row
            const chosenCol = ConnectFourAI.getBestMove(game, 'hard');
            expect(chosenCol).toBe(3);
        });

        it('blocks an opponent vertical 3-in-a-row threat', () => {
            game.dropDisc(1); // Human
            game.dropDisc(3); // AI
            game.dropDisc(1); // Human
            game.dropDisc(3); // AI
            game.dropDisc(1); // Human (3 vertical in col 1!)

            const chosenCol = ConnectFourAI.getBestMove(game, 'hard');
            expect(chosenCol).toBe(1);
        });

        it('blocks an opponent diagonal 3-in-a-row threat', () => {
            const diagGame = new ConnectFourGame(6, 7, mockPlayers.map((p) => ({ ...p })));
            diagGame.dropDisc(0); // Human (5,0)
            diagGame.dropDisc(1); // AI (5,1)
            diagGame.dropDisc(1); // Human (4,1)
            diagGame.dropDisc(2); // AI (5,2)
            diagGame.dropDisc(2); // Human (4,2)
            diagGame.dropDisc(3); // AI (5,3)
            diagGame.dropDisc(2); // Human (3,2)
            diagGame.dropDisc(3); // AI (4,3)
            diagGame.dropDisc(6); // Human (5,6)
            diagGame.dropDisc(3); // AI (3,3)
            diagGame.dropDisc(6); // Human (4,6) -> col 3 lands on row 2, completing diagonal!

            const chosenCol = ConnectFourAI.getBestMove(diagGame, 'hard');
            expect(chosenCol).toBe(3);
        });

        it('blocks an open-ended 2-in-a-row trap before it becomes an unblockable double threat', () => {
            // Bottom row: [_, _, Human, Human, _, _, _] with AI stacked above col 3
            game.dropDisc(3); // Human (5,3)
            game.dropDisc(3); // AI (4,3)
            game.dropDisc(2); // Human (5,2) -> open-ended [_, _, X, X, _, _, _]

            // AI must play col 1 or col 4 to prevent an unblockable [_, X, X, X, _] fork
            const chosenCol = ConnectFourAI.getBestMove(game, 'hard');
            expect([1, 4]).toContain(chosenCol);
        });
    });

    describe('Edge Cases & Difficulty Levels', () => {
        it('returns -1 when the game is already over or board is full', () => {
            [0, 6, 1, 6, 2, 6, 3].forEach((col) => game.dropDisc(col));
            expect(game.isGameOver()).toBe(true);
            expect(ConnectFourAI.getBestMove(game, 'hard')).toBe(-1);
        });

        it('returns a valid playable column across easy, medium, and hard modes on custom board sizes', () => {
            const largeGame = new ConnectFourGame(8, 10, mockPlayers.map((p) => ({ ...p })));
            largeGame.dropDisc(4); // Human moves first

            for (const difficulty of ['easy', 'medium', 'hard']) {
                const col = ConnectFourAI.getBestMove(largeGame, difficulty);
                expect(col).toBeGreaterThanOrEqual(0);
                expect(col).toBeLessThan(largeGame.cols);
                expect(largeGame.findAvailableRow(col)).not.toBe(-1);
            }
        });
    });
});
