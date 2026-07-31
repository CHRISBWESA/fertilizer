import styles from './ResultPanel.module.css'

const LEVEL_COLOR = {
  Low:      { bg: '#fef3c7', text: '#92400e', border: '#fde68a' },
  Adequate: { bg: '#d1fae5', text: '#065f46', border: '#a7f3d0' },
  High:     { bg: '#fee2e2', text: '#991b1b', border: '#fecaca' },
}

function NutrientBadge({ name, ppm, level }) {
  const c = LEVEL_COLOR[level] || LEVEL_COLOR.Adequate
  return (
    <div className={styles.nutrientBox}>
      <div className={styles.nutrientName}>{name}</div>
      <div className={styles.nutrientPpm}>{ppm} ppm</div>
      <span
        className={styles.nutrientBadge}
        style={{ background: c.bg, color: c.text, border: `1px solid ${c.border}` }}
      >
        {level}
      </span>
    </div>
  )
}

function ConfidenceBar({ value, color }) {
  return (
    <div className={styles.confBar}>
      <div
        className={styles.confFill}
        style={{ width: `${value}%`, background: color || 'var(--accent)' }}
      />
    </div>
  )
}

function EmptyState() {
  return (
    <div className={styles.emptyState}>
      <div className={styles.emptyIcon}>
        <svg viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="32" r="30" stroke="#d1fae5" strokeWidth="3"/>
          <path d="M32 18 C20 18 14 26 14 32 C14 44 32 54 32 54 C32 54 50 44 50 32 C50 26 44 18 32 18Z"
            fill="#bbf7d0" stroke="#22c55e" strokeWidth="2"/>
          <circle cx="32" cy="32" r="6" fill="#22c55e" opacity=".6"/>
        </svg>
      </div>
      <p className={styles.emptyTitle}>No recommendation yet</p>
      <p className={styles.emptyText}>Fill in the soil and environment data on the left, then click <strong>Get Recommendation</strong>.</p>
    </div>
  )
}

function LoadingState() {
  return (
    <div className={styles.emptyState}>
      <div className={styles.loadingDots}>
        <span /><span /><span />
      </div>
      <p className={styles.emptyTitle}>Analyzing your soil data...</p>
      <p className={styles.emptyText}>Our AI model is processing your inputs.</p>
    </div>
  )
}

function ErrorState({ message }) {
  return (
    <div className={styles.errorState}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10"/>
        <line x1="12" y1="8" x2="12" y2="12"/>
        <line x1="12" y1="16" x2="12.01" y2="16"/>
      </svg>
      <p>{message}</p>
    </div>
  )
}

export default function ResultPanel({ result, loading, error }) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <span className={styles.headerIcon}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="9 11 12 14 22 4"/>
            <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11"/>
          </svg>
        </span>
        <h2 className={styles.cardTitle}>Recommendation Result</h2>
      </div>

      <div className={styles.body}>
        {loading && <LoadingState />}
        {!loading && error && <ErrorState message={error} />}
        {!loading && !error && !result && <EmptyState />}

        {!loading && !error && result && (
          <>
            {/* Main Result */}
            <div className={styles.resultMain}>
              <div className={styles.fertIcon} style={{ background: result.group_color + '22', border: `2px solid ${result.group_color}44` }}>
                <svg viewBox="0 0 64 64" fill="none">
                  <ellipse cx="32" cy="46" rx="14" ry="12" fill={result.group_color} opacity=".9"/>
                  <rect x="24" y="18" width="16" height="30" rx="3" fill={result.group_color}/>
                  <rect x="26" y="14" width="12" height="6" rx="2" fill={result.group_color} opacity=".7"/>
                  <text x="32" y="38" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold">{result.group_icon}</text>
                </svg>
              </div>

              <div className={styles.resultInfo}>
                <div className={styles.resultLabel}>Recommended Fertilizer</div>
                <div className={styles.fertName} style={{ color: result.group_color }}>
                  {result.specific_fertilizer}
                  <span className={styles.formula}>({result.formula})</span>
                </div>
                <div className={styles.fertDesc}>{result.description}</div>

                <div className={styles.rateSection}>
                  <div className={styles.resultLabel}>Application Rate</div>
                  <div className={styles.rateValue}>{result.application_rate} kg/acre</div>
                </div>
              </div>
            </div>

            {/* Confidence */}
            <div className={styles.confSection}>
              <div className={styles.confRow}>
                <span className={styles.confLabel}>Specific fertilizer confidence</span>
                <span className={styles.confPct}>{result.specific_confidence}%</span>
              </div>
              <ConfidenceBar value={result.specific_confidence} color={result.group_color} />

              <div className={styles.confRow} style={{ marginTop: 8 }}>
                <span className={styles.confLabel}>Fertilizer group confidence</span>
                <span className={styles.confPct}>{result.group_confidence}%</span>
              </div>
              <ConfidenceBar value={result.group_confidence} color={result.group_color} />
            </div>

            {/* Group badge */}
            <div className={styles.groupBadge} style={{ background: result.group_color + '18', border: `1px solid ${result.group_color}44`, color: result.group_color }}>
              <svg viewBox="0 0 20 20" fill="currentColor" style={{ width: 14, height: 14 }}>
                <path fillRule="evenodd" d="M16.403 12.652a3 3 0 000-5.304 3 3 0 00-3.75-3.751 3 3 0 00-5.305 0 3 3 0 00-3.751 3.75 3 3 0 000 5.305 3 3 0 003.75 3.751 3 3 0 005.305 0 3 3 0 003.751-3.75zm-2.546-4.46a.75.75 0 00-1.214-.883l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd"/>
              </svg>
              This recommendation is based on the provided soil nutrient levels and environment conditions.
            </div>

            {/* Nutrient Status */}
            <div className={styles.nutrientSection}>
              <div className={styles.sectionLabel}>Nutrient Status</div>
              <div className={styles.nutrientGrid}>
                <NutrientBadge name="Nitrogen (N)" ppm={result.nitrogen_ppm}   level={result.nitrogen_level}   />
                <NutrientBadge name="Phosphorus (P)" ppm={result.phosphorus_ppm} level={result.phosphorus_level} />
                <NutrientBadge name="Potassium (K)" ppm={result.potassium_ppm}  level={result.potassium_level}  />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
