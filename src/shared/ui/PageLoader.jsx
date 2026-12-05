export function PageLoader({ label = 'Loading Connect Four...' }) {
    return (
        <div className="c4-loader-screen" role="status" aria-live="polite">
            <div className="c4-loader-card">
                <div className="c4-loader-discs" aria-hidden="true">
                    <span style={{ backgroundColor: '#ef4444' }} />
                    <span style={{ backgroundColor: '#f59e0b' }} />
                    <span style={{ backgroundColor: '#bd34fe' }} />
                    <span style={{ backgroundColor: '#41d1ff' }} />
                </div>
                <span className="c4-loader-text">{label}</span>
            </div>
        </div>
    );
}