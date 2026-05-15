import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.brand}>ikyu</span>
        <p className={styles.copy}>© {new Date().getFullYear()} ikyu. All rights reserved.</p>
      </div>
    </footer>
  )
}
