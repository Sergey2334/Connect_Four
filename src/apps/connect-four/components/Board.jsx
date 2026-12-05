import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { WinningLineOverlay } from './WinningLineOverlay.jsx';

export function Board({
                          rows = 6,
                          cols = 7,
                          grid,
                          onColumnClick,
                          boardColor = 'var(--code-bg)',
                          activeColor = '#ef4444',
                          canPlay = false,
                          lastMove = null,
                          winningCells = [],
                          isReplaying = false,
                      }) {
    const [hoveredCol, setHoveredCol] = useState(null);
    const [hasFinePointer, setHasFinePointer] = useState(() =>
        typeof window !== 'undefined'
            ? window.matchMedia('(hover: hover) and (pointer: fine)').matches
            : true
    );
    const [measuredWidth, setMeasuredWidth] = useState(() =>
        typeof window !== 'undefined' ? Math.min(560, window.innerWidth - 24) : 560
    );
    const arenaRef = useRef(null);
    const tableRef = useRef(null);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
        const handlePointerChange = (e) => {
            setHasFinePointer(e.matches);
            if (!e.matches) setHoveredCol(null);
        };

        mediaQuery.addEventListener('change', handlePointerChange);
        return () => mediaQuery.removeEventListener('change', handlePointerChange);
    }, []);

    useEffect(() => {
        const el = arenaRef.current;
        if (!el) return undefined;

        const updateSize = () => {
            const safeCap = typeof window !== 'undefined' ? window.innerWidth - 22 : el.clientWidth;
            setMeasuredWidth(Math.min(el.clientWidth, safeCap));
        };

        updateSize();
        const observer = new ResizeObserver(updateSize);
        observer.observe(el);
        window.addEventListener('resize', updateSize);
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', updateSize);
        };
    }, []);

    const boardGrid = useMemo(
        () => grid || Array.from({ length: rows }, () => Array(cols).fill(null)),
        [grid, rows, cols]
    );

    const isCompact = measuredWidth < 460;
    const gap = isCompact ? (cols >= 9 ? 2 : 4) : 7;
    const chromePadding = isCompact ? 34 : 84;
    const usableWidth = Math.max(180, measuredWidth - chromePadding);
    const maxCellByWidth = Math.floor((usableWidth - (cols + 1) * gap) / cols);
    const maxCellCap = isCompact ? 46 : 64;
    const cellSize = Math.max(14, Math.min(maxCellCap, maxCellByWidth));

    const winningSet = useMemo(() => {
        const set = new Set();
        if (!isReplaying) {
            for (const cell of winningCells) {
                set.add(`${cell.row}-${cell.col}`);
            }
        }
        return set;
    }, [winningCells, isReplaying]);

    const hasWinnerHighlight = winningSet.size >= 2;
    const winnerLineColor =
        hasWinnerHighlight && winningCells.length > 0
            ? boardGrid[winningCells[0].row]?.[winningCells[0].col] || '#bd34fe'
            : '#bd34fe';

    const getLandingRow = (col) => {
        if (col === null || col < 0 || col >= cols) return -1;
        for (let r = rows - 1; r >= 0; r -= 1) {
            if (boardGrid[r][col] === null) return r;
        }
        return -1;
    };

    const showHoverPreview = canPlay && hasFinePointer;
    const landingRow = showHoverPreview ? getLandingRow(hoveredCol) : -1;

    return (
        <section ref={arenaRef} className="c4-board-arena">
            {/* Top Floating Preview Disc (Desktop Mouse Only) */}
            {hasFinePointer && (
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: `repeat(${cols}, ${cellSize}px)`,
                        gap: `${gap}px`,
                        height: `${Math.round(cellSize * 0.72)}px`,
                        paddingInline: isCompact ? '10px' : '14px',
                    }}
                >
                    {Array.from({ length: cols }).map((_, colIdx) => (
                        <div key={colIdx} style={{ display: 'grid', placeItems: 'center' }}>
                            {showHoverPreview && hoveredCol === colIdx && landingRow !== -1 && (
                                <motion.div
                                    layoutId="c4-floating-disc"
                                    style={{
                                        width: `${Math.round(cellSize * 0.68)}px`,
                                        height: `${Math.round(cellSize * 0.68)}px`,
                                        borderRadius: '50%',
                                        backgroundColor: activeColor,
                                        boxShadow: `0 0 12px ${activeColor}`,
                                    }}
                                    transition={{ type: 'spring', stiffness: 450, damping: 28 }}
                                />
                            )}
                        </div>
                    ))}
                </div>
            )}

            <div style={{ position: 'relative', display: 'inline-block', maxWidth: '100%' }}>
                <table
                    ref={tableRef}
                    className="c4-table"
                    style={{
                        backgroundColor: boardColor,
                        '--cell-size': `${cellSize}px`,
                        borderSpacing: `${gap}px`,
                    }}
                    onMouseLeave={() => setHoveredCol(null)}
                >
                    <tbody>
                    {boardGrid.map((row, rowIndex) => (
                        <tr key={rowIndex}>
                            {row.map((cell, colIndex) => {
                                const isTargetLanding =
                                    showHoverPreview &&
                                    hoveredCol === colIndex &&
                                    landingRow === rowIndex &&
                                    cell === null;

                                const isNewlyDropped =
                                    lastMove &&
                                    lastMove.row === rowIndex &&
                                    lastMove.col === colIndex;

                                const isWinningDisc = winningSet.has(`${rowIndex}-${colIndex}`);
                                const dropDistance = -(rowIndex + 1) * (cellSize + gap);

                                return (
                                    <td
                                        key={colIndex}
                                        data-cell={`${rowIndex}-${colIndex}`}
                                        className="c4-td"
                                        onMouseEnter={() => {
                                            if (hasFinePointer) setHoveredCol(colIndex);
                                        }}
                                        onClick={() => onColumnClick && onColumnClick(colIndex)}
                                    >
                                        <div
                                            className="c4-disc"
                                            style={{
                                                backgroundColor: 'var(--bg)',
                                                position: 'relative',
                                                overflow: 'visible',
                                            }}
                                        >
                                            {isTargetLanding && (
                                                <div
                                                    style={{
                                                        position: 'absolute',
                                                        inset: 0,
                                                        borderRadius: '50%',
                                                        backgroundColor: activeColor,
                                                        opacity: 0.28,
                                                        border: `2px dashed ${activeColor}`,
                                                    }}
                                                />
                                            )}

                                            {cell && (
                                                <motion.div
                                                    key={`disc-${rowIndex}-${colIndex}`}
                                                    style={{ width: '100%', height: '100%' }}
                                                    initial={
                                                        isNewlyDropped
                                                            ? { y: dropDistance, scale: 0.94 }
                                                            : false
                                                    }
                                                    animate={{ y: 0, scale: 1 }}
                                                    transition={{
                                                        type: 'spring',
                                                        stiffness: 340,
                                                        damping: 22,
                                                        mass: 0.85,
                                                    }}
                                                >
                                                    <div
                                                        style={{
                                                            width: '100%',
                                                            height: '100%',
                                                            borderRadius: '50%',
                                                            backgroundColor: cell,
                                                            opacity: hasWinnerHighlight && !isWinningDisc ? 0.35 : 1,
                                                            boxShadow: isWinningDisc
                                                                ? `0 0 0 2.5px #ffffff, 0 0 18px ${cell}, 0 0 32px ${cell}`
                                                                : 'inset 0 -3px 6px rgba(0, 0, 0, 0.32)',
                                                            transition: 'opacity 0.35s ease, box-shadow 0.35s ease',
                                                        }}
                                                    />
                                                </motion.div>
                                            )}
                                        </div>
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                    </tbody>

                    <tfoot>
                    <tr>
                        {Array.from({ length: cols }).map((_, colIdx) => {
                            const isHovered = showHoverPreview && hoveredCol === colIdx;
                            return (
                                <th
                                    key={colIdx}
                                    style={{
                                        paddingTop: '4px',
                                        fontFamily: 'var(--mono)',
                                        fontSize: isCompact ? '10px' : '12px',
                                        fontWeight: isHovered ? 800 : 600,
                                        color: isHovered ? 'var(--accent)' : 'var(--text)',
                                        textAlign: 'center',
                                        userSelect: 'none',
                                        transition: 'color 0.15s ease',
                                    }}
                                >
                                    {colIdx + 1}
                                </th>
                            );
                        })}
                    </tr>
                    </tfoot>
                </table>

                <WinningLineOverlay
                    tableRef={tableRef}
                    winningCells={winningCells}
                    winnerColor={winnerLineColor}
                    cellSize={cellSize}
                    isVisible={hasWinnerHighlight}
                />
            </div>
        </section>
    );
}