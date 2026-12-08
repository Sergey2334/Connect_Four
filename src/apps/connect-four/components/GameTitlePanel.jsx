import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { ThemeSwitch } from '../../../shared/ui/ThemeSwitch.jsx';
import { UwuLogoSvg } from './UwuLogoSvg.jsx';
import styles from './GameTitlePanel.module.css';

const SECRET_TAP_COUNT = 5;
const TAP_RESET_MS = 1800;

export function GameTitlePanel({
                                   theme = 'dark',
                                   onToggleTheme,
                                   isSoundEnabled = true,
                                   onToggleSound,
                                   isUwu = false,
                                   onToggleUwu,
                               }) {
    const isDark = theme === 'dark';
    const soundLabel = isSoundEnabled ? 'Mute sound effects' : 'Unmute sound effects';
    const tapStateRef = useRef({ count: 0, lastTap: 0 });

    const handleSecretTap = () => {
        const now = Date.now();
        if (now - tapStateRef.current.lastTap > TAP_RESET_MS) {
            tapStateRef.current.count = 0;
        }
        tapStateRef.current.count += 1;
        tapStateRef.current.lastTap = now;

        if (tapStateRef.current.count >= SECRET_TAP_COUNT) {
            tapStateRef.current.count = 0;
            onToggleUwu?.();
        }
    };

    return (
        <div className={`c4-header-wrapper ${styles.headerWrapper}`}>
            <header className={`c4-title-panel ${styles.titlePanel}`}>
                <div className={`c4-title-center ${styles.titleCenter}`}>
                    {isUwu ? (
                        <div className={styles.uwuBrandRow} onClick={handleSecretTap}>
                            <motion.div
                                initial={{ scale: 0.4, rotate: -14, opacity: 0 }}
                                animate={{ scale: 1, rotate: 0, opacity: 1 }}
                                transition={{ type: 'spring', stiffness: 420, damping: 18 }}
                                className={styles.uwuLogoWrap}
                            >
                                <UwuLogoSvg className={styles.uwuLogo} />
                            </motion.div>

                            <h1 className={`c4-main-title ${styles.mainTitle}`}>
                                COnnect{' '}
                                <span className={`c4-title-accent ${styles.titleAccent} ${styles.uwuAccent}`}>
                                    UwU ✨
                                </span>
                            </h1>
                        </div>
                    ) : (
                        <h1 className={`c4-main-title ${styles.mainTitle}`}>
                            CONNECT{' '}
                            <span
                                className={`c4-title-accent ${styles.titleAccent}`}
                                onClick={handleSecretTap}
                            >
                                FOUR
                            </span>
                        </h1>
                    )}
                </div>

                <div className={`c4-title-actions ${styles.titleActions}`}>
                    <button
                        type="button"
                        className={`counter ${styles.soundButton}`}
                        onClick={onToggleSound}
                        aria-label={soundLabel}
                        title={soundLabel}
                    >
                        {isSoundEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
                    </button>

                    <ThemeSwitch
                        isDark={isDark}
                        onToggle={onToggleTheme}
                    />
                </div>
            </header>

            <div className="ticks" />
        </div>
    );
}