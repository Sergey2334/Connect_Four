import {BOARD_CONSTRAINTS} from '../config/gameConfig.js';

const WIN_SCORE = 1_000_000;

const DIRECTIONS = [
    {dr: 0, dc: 1},
    {dr: 1, dc: 0},
    {dr: 1, dc: 1},
    {dr: 1, dc: -1},
];

export class ConnectFourAI {
    /**
     * Returns the best column index for the current player in `game`.
     * @param {import('./ConnectFourGame.js').ConnectFourGame} game
     * @param {'easy' | 'medium' | 'hard'} difficulty
     * @returns {number}
     */
    static getBestMove(game, difficulty = 'hard') {
        if (!game || game.isGameOver() || game.players.length < 2) {
            return -1;
        }

        const aiPlayer = game.getCurrentPlayer();
        const opponent = game.players[(game.currentPlayerIndex + 1) % game.players.length];
        const aiColor = aiPlayer.color;
        const oppColor = opponent.color;

        const validCols = this.getOrderedValidColumns(game.grid, game.rows, game.cols);
        if (validCols.length === 0) return -1;
        if (validCols.length === 1) return validCols[0];

        if (difficulty === 'easy' && Math.random() < 0.45) {
            return validCols[Math.floor(Math.random() * validCols.length)];
        }

        const immediateWins = game.findWinningColumnsFor(aiColor);
        if (immediateWins.length > 0) {
            return immediateWins[0];
        }

        if (difficulty !== 'easy') {
            const immediateBlocks = game.findWinningColumnsFor(oppColor);
            if (immediateBlocks.length > 0) {
                return immediateBlocks[0];
            }
        }

        const maxDepth = this.resolveSearchDepth(difficulty, game.rows, game.cols);
        const clonedGrid = game.grid.map((row) => [...row]);

        let bestCol = validCols[0];
        let bestScore = -Infinity;
        let alpha = -Infinity;
        const beta = Infinity;

        for (const col of validCols) {
            const row = this.findAvailableRowInGrid(clonedGrid, game.rows, col);
            if (row === -1) continue;

            clonedGrid[row][col] = aiColor;
            const score = this.minimax(
                clonedGrid,
                game.rows,
                game.cols,
                maxDepth - 1,
                alpha,
                beta,
                false,
                aiColor,
                oppColor
            );
            clonedGrid[row][col] = null;

            if (score > bestScore) {
                bestScore = score;
                bestCol = col;
            }
            alpha = Math.max(alpha, bestScore);
        }

        return bestCol;
    }

    static resolveSearchDepth(difficulty, rows, cols) {
        if (difficulty === 'easy') return 2;
        if (difficulty === 'medium') return cols >= 9 ? 3 : 4;

        const cellCount = rows * cols;
        if (cellCount <= 42) return 6;
        if (cellCount <= 64) return 5;
        return 4;
    }

    static getOrderedValidColumns(grid, rows, cols) {
        const valid = [];
        for (let c = 0; c < cols; c += 1) {
            if (this.findAvailableRowInGrid(grid, rows, c) !== -1) {
                valid.push(c);
            }
        }
        const center = (cols - 1) / 2;
        return valid.sort((a, b) => Math.abs(a - center) - Math.abs(b - center));
    }

    static findAvailableRowInGrid(grid, rows, col) {
        for (let r = rows - 1; r >= 0; r -= 1) {
            if (grid[r][col] === null) return r;
        }
        return -1;
    }

    static minimax(grid, rows, cols, depth, alpha, beta, isMaximizing, aiColor, oppColor) {
        const validCols = this.getOrderedValidColumns(grid, rows, cols);

        if (depth === 0 || validCols.length === 0) {
            return this.evaluateBoard(grid, rows, cols, aiColor, oppColor);
        }

        if (isMaximizing) {
            let maxEval = -Infinity;
            for (const col of validCols) {
                const row = this.findAvailableRowInGrid(grid, rows, col);
                grid[row][col] = aiColor;

                let evalScore;
                if (this.hasConnectedFour(grid, rows, cols, row, col, aiColor)) {
                    evalScore = WIN_SCORE + depth * 100;
                } else {
                    evalScore = this.minimax(
                        grid,
                        rows,
                        cols,
                        depth - 1,
                        alpha,
                        beta,
                        false,
                        aiColor,
                        oppColor
                    );
                }

                grid[row][col] = null;
                maxEval = Math.max(maxEval, evalScore);
                alpha = Math.max(alpha, evalScore);
                if (beta <= alpha) break;
            }
            return maxEval;
        } else {
            let minEval = Infinity;
            for (const col of validCols) {
                const row = this.findAvailableRowInGrid(grid, rows, col);
                grid[row][col] = oppColor;

                let evalScore;
                if (this.hasConnectedFour(grid, rows, cols, row, col, oppColor)) {
                    evalScore = -WIN_SCORE - depth * 100;
                } else {
                    evalScore = this.minimax(
                        grid,
                        rows,
                        cols,
                        depth - 1,
                        alpha,
                        beta,
                        true,
                        aiColor,
                        oppColor
                    );
                }

                grid[row][col] = null;
                minEval = Math.min(minEval, evalScore);
                beta = Math.min(beta, evalScore);
                if (beta <= alpha) break;
            }
            return minEval;
        }
    }

    static hasConnectedFour(grid, rows, cols, row, col, color) {
        const target = BOARD_CONSTRAINTS.CONNECT_TARGET;

        for (const {dr, dc} of DIRECTIONS) {
            let count = 1;

            let r = row + dr;
            let c = col + dc;
            while (r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] === color) {
                count += 1;
                r += dr;
                c += dc;
            }

            r = row - dr;
            c = col - dc;
            while (r >= 0 && r < rows && c >= 0 && c < cols && grid[r][c] === color) {
                count += 1;
                r -= dr;
                c -= dc;
            }

            if (count >= target) return true;
        }
        return false;
    }

    static evaluateBoard(grid, rows, cols, aiColor, oppColor) {
        const target = BOARD_CONSTRAINTS.CONNECT_TARGET;
        let score = 0;

        const centerCol = Math.floor(cols / 2);
        for (let r = 0; r < rows; r += 1) {
            if (grid[r][centerCol] === aiColor) {
                score += 6;
            } else if (grid[r][centerCol] === oppColor) {
                score -= 4;
            }
        }

        for (let r = 0; r < rows; r += 1) {
            for (let c = 0; c < cols; c += 1) {
                for (const {dr, dc} of DIRECTIONS) {
                    const endR = r + dr * (target - 1);
                    const endC = c + dc * (target - 1);
                    if (endR < 0 || endR >= rows || endC < 0 || endC >= cols) continue;

                    let aiCount = 0;
                    let oppCount = 0;
                    let emptyCount = 0;

                    for (let i = 0; i < target; i += 1) {
                        const cell = grid[r + dr * i][c + dc * i];
                        if (cell === aiColor) aiCount += 1;
                        else if (cell === oppColor) oppCount += 1;
                        else emptyCount += 1;
                    }

                    score += this.scoreWindow(aiCount, oppCount, emptyCount);
                }
            }
        }

        return score;
    }

    static scoreWindow(aiCount, oppCount, emptyCount) {
        if (aiCount > 0 && oppCount > 0) return 0;

        if (aiCount === 4) return 100_000;
        if (aiCount === 3 && emptyCount === 1) return 18;
        if (aiCount === 2 && emptyCount === 2) return 5;

        if (oppCount === 3 && emptyCount === 1) return -85;
        if (oppCount === 2 && emptyCount === 2) return -6;

        return 0;
    }
}