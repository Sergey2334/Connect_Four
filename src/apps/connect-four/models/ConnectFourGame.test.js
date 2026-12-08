import { describe, it, expect, beforeEach } from 'vitest';
import { ConnectFourGame } from './ConnectFourGame.js';
import { BOARD_CONSTRAINTS } from '../config/gameConfig.js';

describe('ConnectFourGame Engine', () => {
    let game;
    const mockPlayers = [
        { name: 'Alice', color: '#ff0000' },
        { name: 'Bob', color: '#ffff00' },
    ];

    beforeEach(() => {
        // Clone mockPlayers before each test so mid-game mutations don't leak across tests
        game = new ConnectFourGame(
            BOARD_CONSTRAINTS.DEFAULT_ROWS,
            BOARD_CONSTRAINTS.DEFAULT_COLS,
            mockPlayers.map((p) => ({ ...p }))
        );
    });

    describe('Initialization & Board Physics', () => {
        it('creates an empty grid matching default dimensions', () => {
            expect(game.grid).toHaveLength(BOARD_CONSTRAINTS.DEFAULT_ROWS);
            expect(game.grid[0]).toHaveLength(BOARD_CONSTRAINTS.DEFAULT_COLS);
            expect(game.grid.flat().every((cell) => cell === null)).toBe(true);
            expect(game.getCurrentPlayer().name).toBe('Alice');
        });

        it('applies gravity so discs stack from the bottom row upward', () => {
            expect(game.dropDisc(2)).toBe(true); // Alice -> bottom row
            expect(game.grid[game.rows - 1][2]).toBe('#ff0000');

            expect(game.dropDisc(2)).toBe(true); // Bob -> one row above
            expect(game.grid[game.rows - 2][2]).toBe('#ffff00');
            expect(game.getCurrentPlayer().name).toBe('Alice');
        });

        it('rejects drops in out-of-bounds or full columns', () => {
            expect(game.dropDisc(-1)).toBe(false);
            expect(game.dropDisc(game.cols)).toBe(false);

            // Fill column 0 completely
            for (let r = 0; r < game.rows; r += 1) {
                expect(game.dropDisc(0)).toBe(true);
            }

            // Next drop in column 0 must fail without switching turns
            const turnBefore = game.currentPlayerIndex;
            expect(game.dropDisc(0)).toBe(false);
            expect(game.currentPlayerIndex).toBe(turnBefore);
        });
    });

    describe('4-Direction Win Detection', () => {
        it('detects a horizontal 4-in-a-row win and records winningCells', () => {
            game.dropDisc(0); // Alice (row 5, col 0)
            game.dropDisc(0); // Bob
            game.dropDisc(1); // Alice (row 5, col 1)
            game.dropDisc(1); // Bob
            game.dropDisc(2); // Alice (row 5, col 2)
            game.dropDisc(2); // Bob
            game.dropDisc(3); // Alice wins (row 5, col 3)

            expect(game.winner.name).toBe('Alice');
            expect(game.isGameOver()).toBe(true);
            expect(game.winningCells).toHaveLength(4);
            expect(game.statusMessage).toBe('Alice wins the game!');
        });

        it('detects a vertical 4-in-a-row win', () => {
            for (let i = 0; i < 3; i += 1) {
                game.dropDisc(0); // Alice stacks col 0
                game.dropDisc(1); // Bob stacks col 1
            }
            game.dropDisc(0); // Alice's 4th vertical disc

            expect(game.winner.name).toBe('Alice');
            expect(game.winningCells).toEqual([
                { row: 2, col: 0 },
                { row: 3, col: 0 },
                { row: 4, col: 0 },
                { row: 5, col: 0 },
            ]);
        });

        it('detects a diagonal win', () => {
            // Build staircase for Alice on (5,0), (4,1), (3,2), (2,3)
            game.dropDisc(0); // Alice (5,0)

            game.dropDisc(1); // Bob (5,1)
            game.dropDisc(1); // Alice (4,1)

            game.dropDisc(2); // Bob (5,2)
            game.dropDisc(2); // Alice (4,2)
            game.dropDisc(3); // Bob (5,3)
            game.dropDisc(2); // Alice (3,2)

            game.dropDisc(3); // Bob (4,3)
            game.dropDisc(4); // Alice (5,4) - filler
            game.dropDisc(3); // Bob (3,3)
            game.dropDisc(3); // Alice (2,3) -> Diagonal Win!

            expect(game.winner.name).toBe('Alice');
            expect(game.winningCells).toHaveLength(4);
        });
    });

    describe('Draw Detection, Undo & Blunder Detector', () => {
        it('detects a draw on a full 4x4 board with no winner', () => {
            const drawGame = new ConnectFourGame(4, 4, mockPlayers.map((p) => ({ ...p })));
            const safeMoves = [
                0, 1, 0, 1, // Bottom 2 rows: col 0 = A,A; col 1 = B,B
                1, 0, 1, 0, // Top 2 rows: col 0 = B,B; col 1 = A,A
                2, 3, 2, 3, // Bottom 2 rows: col 2 = A,A; col 3 = B,B
                3, 2, 3, 2, // Top 2 rows: col 2 = B,B; col 3 = A,A
            ];

            safeMoves.forEach((col) => drawGame.dropDisc(col));

            expect(drawGame.isDraw).toBe(true);
            expect(drawGame.winner).toBeNull();
            expect(drawGame.isGameOver()).toBe(true);
            expect(drawGame.statusMessage).toBe('Match ended in a draw!');
        });

        it('undoes the last move and restores the previous player turn', () => {
            game.dropDisc(3); // Alice
            expect(game.grid[5][3]).toBe('#ff0000');
            expect(game.getCurrentPlayer().name).toBe('Bob');

            const undone = game.undoLastMove();
            expect(undone).toBe(true);
            expect(game.grid[5][3]).toBeNull();
            expect(game.getCurrentPlayer().name).toBe('Alice');
            expect(game.moveHistory).toHaveLength(0);
        });

        it('prevents undo when history is empty or game is already over', () => {
            expect(game.undoLastMove()).toBe(false);

            // Force a win
            [0, 1, 0, 1, 0, 1, 0].forEach((col) => game.dropDisc(col));
            expect(game.isGameOver()).toBe(true);
            expect(game.undoLastMove()).toBe(false);
        });

        it('flags a missed winning move in statusMessage (Blunder Detector)', () => {
            // Set up 3 in a row for Alice on bottom row (cols 0, 1, 2)
            game.dropDisc(0); // Alice
            game.dropDisc(0); // Bob
            game.dropDisc(1); // Alice
            game.dropDisc(1); // Bob
            game.dropDisc(2); // Alice
            game.dropDisc(2); // Bob

            // Alice could win in col 3 (display column 4), but plays col 6 instead
            game.dropDisc(6);

            expect(game.statusMessage).toContain('Missed win!');
            expect(game.statusMessage).toContain('column 4');
        });
    });

    describe('Mid-Game Customization & Immutability', () => {
        it('updates player name and retroactively recolors existing discs and history', () => {
            game.dropDisc(0); // Alice places #ff0000
            game.updatePlayer(0, { name: 'Super Alice', color: '#00ff00' });

            expect(game.players[0].name).toBe('Super Alice');
            expect(game.grid[5][0]).toBe('#00ff00');
            expect(game.moveHistory[0].color).toBe('#00ff00');
            expect(game.countDiscsByColor('#00ff00')).toBe(1);
            expect(game.countDiscsByColor('#ff0000')).toBe(0);
        });

        it('returns a deep clone from getStateSnapshot so external mutations do not corrupt engine state', () => {
            game.dropDisc(0);
            const snapshot = game.getStateSnapshot();

            snapshot.grid[5][0] = '#000000';
            snapshot.players[0].name = 'Hacked';

            expect(game.grid[5][0]).toBe('#ff0000');
            expect(game.players[0].name).toBe('Alice');
        });
    });
});