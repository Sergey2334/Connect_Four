import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, X } from 'lucide-react';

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
                    className="c4-modal-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={onCancel}
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="c4-confirm-title"
                        className="c4-modal-panel"
                        style={{ maxWidth: '400px' }}
                        initial={{ scale: 0.92, opacity: 0, y: 8 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.92, opacity: 0, y: 8 }}
                        transition={{ duration: 0.18, ease: 'easeOut' }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="c4-modal-header">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                <AlertTriangle
                                    size={18}
                                    style={{ color: isDanger ? '#ef4444' : 'var(--accent)' }}
                                />
                                <h2 id="c4-confirm-title" style={{ margin: 0, fontSize: '17px' }}>
                                    {title}
                                </h2>
                            </div>

                            <button
                                type="button"
                                className="counter"
                                style={{ padding: '4px 6px' }}
                                onClick={onCancel}
                                aria-label="Close modal"
                            >
                                <X size={15} />
                            </button>
                        </div>

                        <div style={{ padding: '18px 20px', fontSize: '14px', lineHeight: 1.5 }}>
                            <p>{message}</p>
                        </div>

                        <div
                            style={{
                                display: 'flex',
                                justifyContent: 'flex-end',
                                gap: '10px',
                                padding: '12px 20px',
                                borderTop: '1px solid var(--border)',
                                background: 'var(--social-bg)',
                            }}
                        >
                            <button type="button" className="counter" onClick={onCancel}>
                                {cancelLabel}
                            </button>

                            <button
                                type="button"
                                className="counter"
                                style={
                                    isDanger
                                        ? {
                                            color: '#ef4444',
                                            background: 'rgba(239, 68, 68, 0.14)',
                                            borderColor: 'rgba(239, 68, 68, 0.45)',
                                        }
                                        : undefined
                                }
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