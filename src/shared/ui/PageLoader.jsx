import styles from './PageLoader.module.css';

export function PageLoader({ label = 'Loading Connect Four...' }) {
    return (
        <div className={styles.screen} role="status" aria-live="polite">
            <div className={styles.card}>
                <div className={styles.discs} aria-hidden="true">
                    <span className={styles.disc} />
                    <span className={styles.disc} />
                    <span className={styles.disc} />
                    <span className={styles.disc} />
                </div>
                <span className={styles.text}>{label}</span>
            </div>
        </div>
    );
}