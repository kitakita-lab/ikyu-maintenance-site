import styles from './CtaSection.module.css'

const FORM_URL = 'https://forms.gle/XXXXXXXX'

export default function CtaSection() {
  return (
    <section className={`section ${styles.section}`}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.label}>Contact</p>
        <h2 className={styles.title}>
          修理・メンテナンスの<br />ご依頼はこちらから
        </h2>
        <p className={styles.desc}>
          フォームに必要事項と商品の写真を添付してご送信ください。<br />
          確認次第、担当者よりご連絡いたします。
        </p>
        <a
          href={FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.button}
        >
          Googleフォームで依頼する
        </a>
        <p className={styles.sub}>
          ご不明な点はフォーム内の「その他・ご質問」欄にてお知らせください
        </p>
      </div>
    </section>
  )
}
