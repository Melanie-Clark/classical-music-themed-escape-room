import styles from './ViolinStringsPuzzle.module.css'

function ViolinStringsPuzzle() {
  return (
    <div className={styles.violinStringsPuzzle}>
      <div
        className={styles.violinContainer}
        role="img"
        aria-label="A violin with thicker strings on the left and thinner strings on the right"
      >
        <div className={styles.violinScroll}></div>
        <div className={styles.violinNeck}></div>
        <div className={styles.violinFingerboard}></div>
        <div className={styles.violinBodyUpper}></div>
        <div className={styles.violinWaist}></div>
        <div className={styles.violinBodyLower}></div>

        <div className={styles.fHoleLeft}></div>
        <div className={styles.fHoleRight}></div>

        <div className={styles.violinBridge}></div>

        <div className={`${styles.violinString} ${styles.string1}`}></div>
        <div className={`${styles.violinString} ${styles.string2}`}></div>
        <div className={`${styles.violinString} ${styles.string3}`}></div>
        <div className={`${styles.violinString} ${styles.string4}`}></div>

        <div className={styles.violinTailpiece}></div>
        <div className={styles.violinChinrest}></div>
      </div>
    </div>
  )
}

export default ViolinStringsPuzzle
