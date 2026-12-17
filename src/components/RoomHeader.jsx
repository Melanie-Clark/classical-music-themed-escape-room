import { Link } from 'react-router'
import styles from './RoomHeader.module.css'

function RoomHeader({ title, children }) {
  return (
    <header className={styles.roomHeader}>
      <Link to="/rooms" className={styles.backLink}>
        ← Back to rooms
      </Link>

      <h1 className={styles.roomTitle}>{title}</h1>

      {children ? <div className={styles.roomActions}>{children}</div> : null}
    </header>
  )
}

export default RoomHeader
