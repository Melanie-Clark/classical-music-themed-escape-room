import styles from './SaveWarning.module.css'

function SaveWarning({ canSave }) {
  if (canSave) {
    return null
  }

  return (
    <p className={styles.warning} role="status">
      Your progress can't be saved in this browser, so it will be lost when you
      close this tab.
    </p>
  )
}

export default SaveWarning
