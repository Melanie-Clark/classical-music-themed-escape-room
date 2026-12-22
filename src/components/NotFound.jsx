import { Link } from 'react-router'
import styles from './NotFound.module.css'

function NotFound() {
  return (
    <main className={styles.notFoundPage}>
      <meta name="robots" content="noindex" />
      <section
        className={styles.notFoundCard}
        aria-labelledby="not-found-title"
      >
        <p className={styles.eyebrow}>404 · Lost in the score</p>
        <div className={styles.staff} aria-hidden="true">
          <span>♪</span>
          <span>♫</span>
          <span>♪</span>
        </div>
        <h1 id="not-found-title" className={styles.title}>
          This page is out of tune
        </h1>
        <p className={styles.message}>
          The page you’re looking for doesn’t exist.
        </p>
        <nav className={styles.links} aria-label="Find your way back">
          <Link to="/" className={styles.link} tabIndex={0}>
            Return home <span aria-hidden="true">→</span>
          </Link>
          <Link to="/rooms" className={styles.link} tabIndex={0}>
            Browse rooms <span aria-hidden="true">→</span>
          </Link>
        </nav>
      </section>
    </main>
  )
}

export default NotFound
