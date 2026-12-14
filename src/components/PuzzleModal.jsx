
import styles from './PuzzleModal.module.css'

function PuzzleModal({ title, open, onClose, children }) {
  if (!open) {
    return null
  }

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div
        className={styles.modalContent}
        onClick={(event) => event.stopPropagation()}
      >
        <div className={styles.modalHeader}>
          <h2>{title}</h2>

          <button
            type="button"
            className={styles.closeButton}
            onClick={onClose}
            aria-label="Close puzzle"
          >
            ×
          </button>
        </div>

        <div className={styles.modalBody}>{children}</div>
      </div>
    </div>
  )
}

export default PuzzleModal
