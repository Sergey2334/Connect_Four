import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export function WinningLineOverlay({
                                       tableRef,
                                       winningCells = [],
                                       winnerColor = '#bd34fe',
                                       cellSize = 54,
                                       isVisible = false,
                                   }) {
    const [coords, setCoords] = useState(null);

    useEffect(() => {
        if (!isVisible || !tableRef.current || winningCells.length < 2) {
            setCoords(null);
            return;
        }

        const tableEl = tableRef.current;
        const first = winningCells[0];
        const last = winningCells[winningCells.length - 1];
        const firstTd = tableEl.querySelector(`td[data-cell="${first.row}-${first.col}"]`);
        const lastTd = tableEl.querySelector(`td[data-cell="${last.row}-${last.col}"]`);

        if (!firstTd || !lastTd) return;

        const tableRect = tableEl.getBoundingClientRect();
        const firstRect = firstTd.getBoundingClientRect();
        const lastRect = lastTd.getBoundingClientRect();

        setCoords({
            x1: firstRect.left - tableRect.left + firstRect.width / 2,
            y1: firstRect.top - tableRect.top + firstRect.height / 2,
            x2: lastRect.left - tableRect.left + lastRect.width / 2,
            y2: lastRect.top - tableRect.top + lastRect.height / 2,
        });
    }, [isVisible, winningCells, tableRef]);

    if (!coords) return null;

    return (
        <svg
            aria-hidden="true"
            style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                pointerEvents: 'none',
                overflow: 'visible',
            }}
        >
            {/* Soft Wide Colored Aura */}
            <motion.line
                x1={coords.x1}
                y1={coords.y1}
                x2={coords.x2}
                y2={coords.y2}
                stroke={winnerColor}
                strokeWidth={Math.round(cellSize * 0.52)}
                strokeLinecap="round"
                opacity={0.28}
                style={{ filter: `blur(${Math.round(cellSize * 0.18)}px)` }}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.22, duration: 0.45, ease: 'easeOut' }}
            />

            {/* Sleek Translucent Energy Thread */}
            <motion.line
                x1={coords.x1}
                y1={coords.y1}
                x2={coords.x2}
                y2={coords.y2}
                stroke="#ffffff"
                strokeWidth={3}
                strokeLinecap="round"
                strokeDasharray="6 6"
                opacity={0.85}
                style={{ filter: `drop-shadow(0 0 6px ${winnerColor})` }}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.22, duration: 0.45, ease: 'easeOut' }}
            />

            {/* Glowing Endpoint Dots */}
            {[
                { x: coords.x1, y: coords.y1 },
                { x: coords.x2, y: coords.y2 },
            ].map((pt, idx) => (
                <motion.circle
                    key={idx}
                    cx={pt.x}
                    cy={pt.y}
                    r={Math.max(4, Math.round(cellSize * 0.11))}
                    fill="#ffffff"
                    style={{ filter: `drop-shadow(0 0 8px ${winnerColor})` }}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 0.95 }}
                    transition={{ delay: 0.25 + idx * 0.2, duration: 0.25 }}
                />
            ))}
        </svg>
    );
}