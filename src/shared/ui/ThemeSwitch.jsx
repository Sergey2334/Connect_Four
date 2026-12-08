import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import styles from './ThemeSwitch.module.css';

export function ThemeSwitch({ isDark, onToggle }) {
    const label = isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode';

    return (
        <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={label}
            className={styles.switch}
            onClick={onToggle}
            title={label}
        >
            <motion.span
                className={styles.thumb}
                layout
                transition={{ type: 'spring', stiffness: 522, damping: 32 }}
            >
                {isDark ? <Moon size={13} /> : <Sun size={13} />}
            </motion.span>
        </button>
    );
}