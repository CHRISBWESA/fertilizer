import styles from './Hero.module.css'

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.overlay} />
      <div className={styles.content}>
        <h1 className={styles.title}>Smart Fertilizer Recommendation System</h1>
        <p className={styles.subtitle}>
          Get the best fertilizer type and application rate for your crops
        </p>
        <div className={styles.divider} />
      </div>
      <div className={styles.plantWrap}>
        <svg className={styles.plant} viewBox="0 0 120 200" fill="none">
          <path d="M60 180 Q60 120 60 80" stroke="#4ade80" strokeWidth="4" strokeLinecap="round"/>
          <ellipse cx="60" cy="60" rx="35" ry="45" fill="#16a34a" opacity=".85" transform="rotate(-20 60 60)"/>
          <ellipse cx="60" cy="55" rx="28" ry="38" fill="#22c55e" opacity=".9" transform="rotate(15 60 55)"/>
          <ellipse cx="60" cy="50" rx="22" ry="30" fill="#4ade80" opacity=".8"/>
          <path d="M55 85 Q35 70 25 45" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" fill="none"/>
          <path d="M65 85 Q85 70 95 45" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" fill="none"/>
        </svg>
      </div>
    </section>
  )
}
