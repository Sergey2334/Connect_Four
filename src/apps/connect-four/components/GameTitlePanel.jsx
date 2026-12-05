import { Volume2, VolumeX } from 'lucide-react';
import { ThemeSwitch } from '../../../shared/ui/ThemeSwitch.jsx';

export function GameTitlePanel({
                                   theme = 'dark',
                                   onToggleTheme,
                                   isSoundEnabled = true,
                                   onToggleSound,
                               }) {
    const isDark = theme === 'dark';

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
                        className="counter"
                        style={{ padding: '6px 9px' }}
                        onClick={onToggleSound}
                        aria-label={isSoundEnabled ? 'Mute sound effects' : 'Unmute sound effects'}
                        title={isSoundEnabled ? 'Mute sound effects' : 'Unmute sound effects'}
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