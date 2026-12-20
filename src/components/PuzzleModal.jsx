import styles from './PuzzleModal.module.css'

function PuzzleModal({
  label,
  open,
  onClose,
  children,
  closeLabel = 'Close puzzle',
  size,
}) {
  if (!open) {
    return null
  }

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div
        className={styles.modalContent}
        aria-label={label}
        role="dialog"
        aria-modal="true"
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.modalHeader}>
          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label={closeLabel}
          >
            ×
          </button>
        </div>

        <div
          className={
            size === 'small'
              ? `${styles.modalBody} ${styles.small}`
              : styles.modalBody
          }
        >
          {children}
        </div>
      </div>
    </div>
  )
}

export default PuzzleModal
