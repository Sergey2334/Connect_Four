import { Volume2, VolumeX } from 'lucide-react';
import { ThemeSwitch } from '../../../shared/ui/ThemeSwitch.jsx';
import styles from './GameTitlePanel.module.css';

export function GameTitlePanel({
                                   theme = 'dark',
                                   onToggleTheme,
                                   isSoundEnabled = true,
                                   onToggleSound,
                               }) {
    const isDark = theme === 'dark';
    const soundLabel = isSoundEnabled ? 'Mute sound effects' : 'Unmute sound effects';

    return (
        <div className="c4-header-wrapper">
            <header className="c4-title-panel">
                <div className="c4-title-center">
                    <h1 className="c4-main-title">
                        CONNECT <span className="c4-title-accent">FOUR</span>
                    </h1>
                </div>

                <div className="c4-title-actions">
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