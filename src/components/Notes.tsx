import styles from './Notes.module.css'

const notes = [
  'ご依頼いただけるのは、ikyuでご購入いただいたアクセサリーに限らせていただきます。',
  '修理・メンテナンスの受付は、Googleフォームのみとなります。SNSのDMや直接のメールでのご依頼はお断りしております。',
  '破損の程度によっては、修理が困難な場合があります。その際は事前にご連絡いたします。',
  '紛失・盗難・お客様の故意による破損については対応いたしかねます。',
  '修理中の商品の紛失・破損については、誠実に対応いたしますが、完全な補償をお約束することが難しい場合がございます。あらかじめご了承ください。',
  '写真は複数枚（全体・破損箇所のアップ）をGoogleフォームよりお送りください。',
  '繁忙期は対応に通常より時間をいただく場合がございます。',
]

export default function Notes() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <p className="section-label">Notes</p>
        <h2 className="section-title">ご依頼前にご確認ください</h2>
        <div className="divider" />

        <ul className={styles.list}>
          {notes.map((note, i) => (
            <li key={i} className={styles.item}>
              <span className={styles.icon}>!</span>
              <p className={styles.text}>{note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
