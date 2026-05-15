import styles from './ServiceTypes.module.css'

const free = [
  '金具の軽微なゆがみ調整',
  'チェーンの絡まり解消',
  '留め具（クラスプ）の動作確認・簡単な調整',
  'アクセサリーの軽い汚れ拭き取り',
]

const paid = [
  'チェーン・パーツの交換・修理',
  '留め具（クラスプ）の交換',
  'ビーズ・石の付け直し',
  '金属部品の再メッキ・コーティング',
  'その他、部品交換を伴う修理全般',
]

export default function ServiceTypes() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <p className="section-label">Service</p>
        <h2 className="section-title">無料・有料の対応について</h2>
        <p className="section-desc">
          修理の内容によって、無料対応と有料対応に分かれます。<br />
          まずはお気軽にご相談ください。
        </p>
        <div className="divider" />

        <div className={styles.grid}>
          <div className={`${styles.card} ${styles.cardFree}`}>
            <div className={styles.cardHeader}>
              <span className={`${styles.badge} ${styles.badgeFree}`}>無料</span>
              <h3 className={styles.cardTitle}>無料で対応できること</h3>
            </div>
            <ul className={styles.list}>
              {free.map((item) => (
                <li key={item} className={styles.listItem}>
                  <span className={`${styles.dot} ${styles.dotFree}`} />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className={`${styles.card} ${styles.cardPaid}`}>
            <div className={styles.cardHeader}>
              <span className={`${styles.badge} ${styles.badgePaid}`}>有料</span>
              <h3 className={styles.cardTitle}>有料での対応になること</h3>
            </div>
            <ul className={styles.list}>
              {paid.map((item) => (
                <li key={item} className={styles.listItem}>
                  <span className={`${styles.dot} ${styles.dotPaid}`} />
                  {item}
                </li>
              ))}
            </ul>
            <p className={styles.paidNote}>
              ※ 料金はご依頼内容を確認後にお見積もりいたします
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
