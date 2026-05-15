import styles from './Header.module.css'

const FORM_URL = 'https://forms.gle/XXXXXXXX'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <span className={styles.logo}>ikyu</span>
        <a
          href={FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.cta}
        >
          修理を依頼する
        </a>
      </div>
    </header>
  )
}
