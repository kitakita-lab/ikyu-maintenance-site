import styles from './Flow.module.css'

const steps = [
  {
    num: '01',
    title: 'フォームからご依頼',
    desc: 'このページのボタンからGoogleフォームへアクセスし、商品の状態・症状・写真をご送付ください。',
  },
  {
    num: '02',
    title: '内容の確認・ご返信',
    desc: 'ご依頼内容を確認し、3〜5営業日以内にikyuよりメールにてご連絡いたします。有料の場合はお見積もりをお伝えします。',
  },
  {
    num: '03',
    title: '商品の発送',
    desc: 'ご確認・お支払い（有料の場合）の後、ご指定の送付先に商品をお送りください。送料はお客様ご負担となります。',
  },
  {
    num: '04',
    title: '修理・メンテナンス',
    desc: '商品到着後、丁寧に修理・メンテナンスを行います。作業期間は内容によって異なります（目安：1〜4週間）。',
  },
  {
    num: '05',
    title: 'お返し',
    desc: '作業完了後、ご登録いただいたご住所へ返送いたします。返送料はikyuが負担いたします。',
  },
]

export default function Flow() {
  return (
    <section className={`section ${styles.section}`}>
      <div className="container">
        <p className="section-label">Flow</p>
        <h2 className="section-title">依頼の流れ</h2>
        <p className="section-desc">
          ご依頼からお返しまで、スムーズにご対応できるよう努めております。
        </p>
        <div className="divider" />

        <ol className={styles.list}>
          {steps.map((step, i) => (
            <li key={step.num} className={styles.item}>
              <div className={styles.left}>
                <span className={styles.num}>{step.num}</span>
                {i < steps.length - 1 && <span className={styles.line} />}
              </div>
              <div className={styles.content}>
                <h3 className={styles.title}>{step.title}</h3>
                <p className={styles.desc}>{step.desc}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
