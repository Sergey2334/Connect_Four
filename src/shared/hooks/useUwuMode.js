import { useCallback, useEffect, useState } from 'react';

function readInitialUwu() {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    const val = params.get('uwu');
    return val === 'true' || val === '1';
}

export function useUwuMode() {
    const [isUwu, setIsUwu] = useState(readInitialUwu);

    const toggleUwu = useCallback(() => {
        setIsUwu((prev) => !prev);
    }, []);

    useEffect(() => {
        const root = document.documentElement;
        if (isUwu) {
            root.dataset.uwu = 'true';
        } else {
            delete root.dataset.uwu;
        }

        const url = new URL(window.location.href);
        if (isUwu) {
            url.searchParams.set('uwu', 'true');
        } else {
            url.searchParams.delete('uwu');
        }
        window.history.replaceState({}, '', url);
    }, [isUwu]);

    // Secret keyboard sequence: typing "uwu" outside text inputs toggles UwU mode
    useEffect(() => {
        let buffer = '';

        const handleKeyDown = (e) => {
            const tag = e.target?.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA' || e.target?.isContentEditable) {
                return;
            }
            if (e.key.length !== 1) return;

            buffer = (buffer + e.key.toLowerCase()).slice(-3);
            if (buffer === 'uwu') {
                buffer = '';
                toggleUwu();
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [toggleUwu]);

    return { isUwu, toggleUwu };
}