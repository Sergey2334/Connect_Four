import {motion} from 'framer-motion';
import {Moon, Sun} from 'lucide-react';

export function ThemeSwitch({isDark, onToggle}) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={isDark}
            aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className={`c4-ios-switch ${isDark ? 'is-dark' : 'is-light'}`}
            onClick={onToggle}
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
            <motion.span
                className="c4-ios-thumb"
                layout
                transition={{type: 'spring', stiffness: 522, damping: 32}}
            >
                {isDark ? <Moon size={13}/> : <Sun size={13}/>}
            </motion.span>
        </button>
    );
}