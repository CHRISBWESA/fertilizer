import { useNavigate } from 'react-router-dom'
import styles from './HistoryPage.module.css'

const LEVEL_STYLE = {
  Low:      { background: '#fef3c7', color: '#92400e' },
  Adequate: { background: '#d1fae5', color: '#065f46' },
  High:     { background: '#fee2e2', color: '#991b1b' },
}

export default function HistoryPage({ history }) {
  const navigate = useNavigate()

  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.headerIcon}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <div>
            <h1 className={styles.title}>Recommendation History</h1>
            <p className={styles.subtitle}>All fertilizer recommendations made during this session.</p>
          </div>
          {history.length > 0 && (
            <span className={styles.badge}>{history.length} record{history.length !== 1 ? 's' : ''}</span>
          )}
        </div>
      </div>

      <div className={styles.content}>
        {history.length === 0 ? (
          <div className={styles.empty}>
            <div className={styles.emptyIcon}>
              <svg viewBox="0 0 64 64" fill="none">
                <circle cx="32" cy="32" r="30" stroke="#d1fae5" strokeWidth="2.5"/>
                <circle cx="32" cy="32" r="10" stroke="#22c55e" strokeWidth="2" opacity=".4"/>
                <polyline points="32 22 32 32 38 36" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
            </div>
            <p className={styles.emptyTitle}>No history yet</p>
            <p className={styles.emptyText}>Go to <strong>Home</strong> or <strong>Recommendations</strong> and run a prediction — it will appear here.</p>
            <button className={styles.goBtn} onClick={() => navigate('/recommendations')}>
              <svg viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd"/></svg>
              Make a Recommendation
            </button>
          </div>
        ) : (
          <div className={styles.list}>
            {history.map((rec) => (
              <div key={rec.id} className={styles.card}>
                {/* Left: fertilizer identity */}
                <div className={styles.cardLeft}>
                  <div className={styles.fertBadge} style={{ background: rec.group_color + '22', border: `2px solid ${rec.group_color}44` }}>
                    <svg viewBox="0 0 40 40" fill="none">
                      <ellipse cx="20" cy="30" rx="9" ry="7" fill={rec.group_color} opacity=".9"/>
                      <rect x="14" y="11" width="12" height="20" rx="2" fill={rec.group_color}/>
                      <rect x="16" y="8" width="8" height="5" rx="1.5" fill={rec.group_color} opacity=".7"/>
                      <text x="20" y="25" textAnchor="middle" fill="white" fontSize="5" fontWeight="bold">{rec.group_icon}</text>
                    </svg>
                  </div>
                  <div>
                    <div className={styles.fertName} style={{ color: rec.group_color }}>{rec.specific_fertilizer}</div>
                    <div className={styles.fertFormula}>{rec.formula}</div>
                    <div className={styles.fertGroup}>{rec.fertilizer_group}</div>
                  </div>
                </div>

                {/* Center: NPK + rate */}
                <div className={styles.cardMid}>
                  <div className={styles.npkRow}>
                    {[
                      { label: 'N', ppm: rec.nitrogen_ppm,   level: rec.nitrogen_level },
                      { label: 'P', ppm: rec.phosphorus_ppm, level: rec.phosphorus_level },
                      { label: 'K', ppm: rec.potassium_ppm,  level: rec.potassium_level },
                    ].map(n => (
                      <div key={n.label} className={styles.npkChip}>
                        <span className={styles.npkLabel}>{n.label}</span>
                        <span className={styles.npkPpm}>{n.ppm}</span>
                        <span className={styles.npkLevel} style={LEVEL_STYLE[n.level]}>{n.level}</span>
                      </div>
                    ))}
                  </div>
                  <div className={styles.rateRow}>
                    <span className={styles.rateLabel}>Application Rate</span>
                    <span className={styles.rateVal}>{rec.application_rate} kg/acre</span>
                  </div>
                </div>

                {/* Right: confidence + timestamp */}
                <div className={styles.cardRight}>
                  <div className={styles.confWrap}>
                    <span className={styles.confLabel}>Confidence</span>
                    <span className={styles.confVal} style={{ color: rec.group_color }}>{rec.specific_confidence}%</span>
                  </div>
                  <div className={styles.timestamp}>{rec.timestamp}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
