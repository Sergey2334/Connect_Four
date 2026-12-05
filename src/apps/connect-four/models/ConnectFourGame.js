import { BOARD_CONSTRAINTS } from '../config/gameConfig.js';

export class ConnectFourGame {
    constructor(
        rows = BOARD_CONSTRAINTS.DEFAULT_ROWS,
        cols = BOARD_CONSTRAINTS.DEFAULT_COLS,
        players = []
    ) {
        this.rows = rows;
        this.cols = cols;
        this.players = players;
        this.grid = this.createEmptyGrid();
        this.currentPlayerIndex = 0;
        this.moveHistory = [];
        this.winner = null;
        this.winningCells = []; // Stores [{ row, col }, ...] for the winning line
        this.isDraw = false;
        this.statusMessage = '';
    }

    createEmptyGrid() {
        return Array.from({ length: this.rows }, () => Array(this.cols).fill(null));
    }

    getCurrentPlayer() {
        return this.players[this.currentPlayerIndex];
    }

    isGameOver() {
        return this.winner !== null || this.isDraw;
    }

    updatePlayer(playerIndex, { name, color }) {
        const player = this.players[playerIndex];
        if (!player) return;

        const oldColor = player.color;

        if (typeof name === 'string') {
            player.name = name;
        }

        if (color && color !== oldColor) {
            player.color = color;

            for (let r = 0; r < this.rows; r += 1) {
                for (let c = 0; c < this.cols; c += 1) {
                    if (this.grid[r][c] === oldColor) {
                        this.grid[r][c] = color;
                    }
                }
            }

            for (const move of this.moveHistory) {
                if (move.playerIndex === playerIndex) {
                    move.color = color;
                }
            }
        }
    }

    findAvailableRow(col) {
        if (col < 0 || col >= this.cols) return -1;
        for (let r = this.rows - 1; r >= 0; r -= 1) {
            if (this.grid[r][col] === null) {
                return r;
            }
        }
        return -1;
    }

    findWinningColumnsFor(color) {
        const winningCols = [];
        for (let c = 0; c < this.cols; c += 1) {
            const r = this.findAvailableRow(c);
            if (r !== -1) {
                this.grid[r][c] = color;
                const winLine = this.findWinLine(r, c, color);
                this.grid[r][c] = null;
                if (winLine) {
                    winningCols.push(c);
                }
            }
        }
        return winningCols;
    }

    dropDisc(col) {
        if (this.isGameOver()) return false;

        const row = this.findAvailableRow(col);
        if (row === -1) return false;

        const player = this.getCurrentPlayer();

        const possibleWinCols = this.findWinningColumnsFor(player.color);
        if (possibleWinCols.length > 0 && !possibleWinCols.includes(col)) {
            const displayCols = possibleWinCols.map((c) => c + 1).join(', ');
            this.statusMessage = `Missed win! ${player.name} could have won in column ${displayCols}.`;
        } else {
            this.statusMessage = '';
        }

        this.grid[row][col] = player.color;
        this.moveHistory.push({
            row,
            col,
            playerIndex: this.currentPlayerIndex,
            color: player.color,
        });

        const winLine = this.findWinLine(row, col, player.color);
        if (winLine) {
            this.winner = player;
            this.winningCells = winLine;
            this.statusMessage = `${player.name} wins the game!`;
            return true;
        }

        if (this.isBoardFull()) {
            this.isDraw = true;
            this.statusMessage = 'Match ended in a draw!';
            return true;
        }

        this.switchTurn();
        return true;
    }

    switchTurn() {
        this.currentPlayerIndex = (this.currentPlayerIndex + 1) % this.players.length;
    }

    undoLastMove() {
        if (this.moveHistory.length === 0 || this.isGameOver()) return false;

        const lastMove = this.moveHistory.pop();
        this.grid[lastMove.row][lastMove.col] = null;
        this.currentPlayerIndex = lastMove.playerIndex;
        this.statusMessage = `${this.getCurrentPlayer().name} undid their last move.`;
        return true;
    }

    getRandomValidColumn() {
        const validCols = [];
        for (let c = 0; c < this.cols; c += 1) {
            if (this.findAvailableRow(c) !== -1) {
                validCols.push(c);
            }
        }
        if (validCols.length === 0) return -1;
        const randomIdx = Math.floor(Math.random() * validCols.length);
        return validCols[randomIdx];
    }

    isBoardFull() {
        for (let c = 0; c < this.cols; c += 1) {
            if (this.grid[0][c] === null) return false;
        }
        return true;
    }

    /**
     * Returns the array of connected { row, col } coordinates if >= 4 in a row,
     * or null if no win.
     */
    findWinLine(row, col, color) {
        const directions = [
            { dr: 0, dc: 1 },
            { dr: 1, dc: 0 },
            { dr: 1, dc: 1 },
            { dr: 1, dc: -1 },
        ];

        for (const { dr, dc } of directions) {
            const cells = [{ row, col }];

            let r = row + dr;
            let c = col + dc;
            while (this.isSameColor(r, c, color)) {
                cells.push({ row: r, col: c });
                r += dr;
                c += dc;
            }

            r = row - dr;
            c = col - dc;
            while (this.isSameColor(r, c, color)) {
                cells.unshift({ row: r, col: c });
                r -= dr;
                c -= dc;
            }

            if (cells.length >= BOARD_CONSTRAINTS.CONNECT_TARGET) {
                return cells;
            }
        }

        return null;
    }

    isSameColor(row, col, color) {
        if (row < 0 || row >= this.rows || col < 0 || col >= this.cols) {
            return false;
        }
        return this.grid[row][col] === color;
    }

    countDiscsByColor(color) {
        let total = 0;
        for (let r = 0; r < this.rows; r += 1) {
            for (let c = 0; c < this.cols; c += 1) {
                if (this.grid[r][c] === color) {
                    total += 1;
                }
            }
        }
        return total;
    }

    getStateSnapshot() {
        return {
            rows: this.rows,
            cols: this.cols,
            grid: this.grid.map((row) => [...row]),
            players: this.players.map((p) => ({ ...p })),
            currentPlayer: { ...this.getCurrentPlayer() },
            winner: this.winner ? { ...this.winner } : null,
            winningCells: this.winningCells.map((cell) => ({ ...cell })),
            isDraw: this.isDraw,
            isGameOver: this.isGameOver(),
            statusMessage: this.statusMessage,
            moveHistory: [...this.moveHistory],
        };
    }
}