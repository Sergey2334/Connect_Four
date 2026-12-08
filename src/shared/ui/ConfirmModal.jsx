import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';
import styles from './ConfirmModal.module.css';

export function ConfirmModal({
                                 isOpen,
                                 title = 'Confirm Action',
                                 message = 'Are you sure you want to proceed?',
                                 confirmLabel = 'Confirm',
                                 cancelLabel = 'Cancel',
                                 isDanger = false,
                                 onConfirm,
                                 onCancel,
                             }) {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className={styles.backdrop}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onCancel}
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="c4-confirm-title"
                        className={styles.panel}
                        initial={{ scale: 0.92, opacity: 0, y: 8 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.92, opacity: 0, y: 8 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className={styles.header}>
                            <div className={styles.titleGroup}>
                                <AlertTriangle
                                    size={18}
                                    className={styles.icon}
                                    data-danger={isDanger}
                                />
                                <h2 id="c4-confirm-title" className={styles.title}>
                                    {title}
                                </h2>
                            </div>

                            <button
                                type="button"
                                className={`counter ${styles.closeButton}`}
                                onClick={onCancel}
                                aria-label="Close modal"
                            >
                                <X size={15} />
                            </button>
                        </div>

                        <div className={styles.body}>
                            <p className={styles.message}>{message}</p>
                        </div>

                        <div className={styles.footer}>
                            <button type="button" className="counter" onClick={onCancel}>
                                {cancelLabel}
                            </button>

                            <button
                                type="button"
                                className={`counter ${isDanger ? styles.dangerButton : ''}`.trim()}
                                onClick={onConfirm}
                            >
                                {confirmLabel}
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}