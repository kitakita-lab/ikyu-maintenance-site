import styles from './Hero.module.css'

const FORM_URL = 'https://forms.gle/XXXXXXXX'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.label}>Repair &amp; Maintenance</p>
        <h1 className={styles.title}>
          大切なアクセサリーを、<br />
          もう一度輝かせるために。
        </h1>
        <p className={styles.desc}>
          ikyuのアクセサリーに関する修理・メンテナンスのご依頼を承っております。<br />
          日々の使用で生じた小さな傷みも、丁寧に対応いたします。
        </p>
        <a
          href={FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.button}
        >
          修理・メンテナンスを依頼する
        </a>
        <p className={styles.note}>Googleフォームにて受付しております</p>
      </div>
    </section>
  )
}
