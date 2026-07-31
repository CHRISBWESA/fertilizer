import styles from './AboutPage.module.css'

const FERTILIZERS = [
  { name: 'Urea',          formula: '46-0-0',   group: 'Nitrogen-Based',   color: '#16a34a', rule: 'When Nitrogen is Low' },
  { name: 'MOP',           formula: '0-0-60',   group: 'Potassium-Based',  color: '#2563eb', rule: 'When Potassium is Low' },
  { name: 'DAP',           formula: '18-46-0',  group: 'Phosphorus-Based', color: '#d97706', rule: 'P=Low + N=Low, Sowing stage' },
  { name: 'SSP',           formula: '0-16-0',   group: 'Phosphorus-Based', color: '#d97706', rule: 'P=Low + Sandy soil' },
  { name: '14-35-14',      formula: '14-35-14', group: 'Phosphorus-Based', color: '#d97706', rule: 'P=Low + Clay/Loam soil' },
  { name: '20-20',         formula: '20-20-20', group: 'Balanced-NPK',     color: '#7c3aed', rule: 'All adequate + Silt/Sandy' },
  { name: '28-28',         formula: '28-28-0',  group: 'Balanced-NPK',     color: '#7c3aed', rule: 'All adequate + Clay + High Rainfall' },
  { name: '17-17-17',      formula: '17-17-17', group: 'Balanced-NPK',     color: '#7c3aed', rule: 'All adequate + Loam + Spring' },
  { name: 'NPK',           formula: 'N-P-K',    group: 'Balanced-NPK',     color: '#7c3aed', rule: 'ALL nutrients Low (depleted soil)' },
  { name: 'Compost',       formula: 'Organic',  group: 'Organic-Micro',    color: '#0d9488', rule: 'Sandy soil + Acidic pH (4.8–6.3)' },
  { name: 'Zinc Sulphate', formula: 'ZnSO₄',   group: 'Organic-Micro',    color: '#0d9488', rule: 'Very low pH (4.5–6.2) + Adequate NPK' },
]

const STATS = [
  { value: '30,300', label: 'Training Records' },
  { value: '94.6%',  label: 'Specific Fertilizer Accuracy' },
  { value: '98.9%',  label: 'Fertilizer Group Accuracy' },
  { value: '11',     label: 'Fertilizer Types' },
]

const TECH_ICONS = {
  Python: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M12 2C8.5 2 6 4 6 7v2h6v1H5C3.3 10 2 11.5 2 13.5S3.3 17 5 17h1v2c0 3 2.5 5 6 5s6-2 6-5v-2h-6v-1h7c1.7 0 3-1.5 3-3.5S20.7 10 19 10h-1V7c0-3-2.5-5-6-5z"/>
      <circle cx="9" cy="7" r="1" fill="currentColor"/>
      <circle cx="15" cy="17" r="1" fill="currentColor"/>
    </svg>
  ),
  XGBoost: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
    </svg>
  ),
  'scikit-learn': (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="3"/>
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1l2.1-2.1M17 7l2.1-2.1"/>
    </svg>
  ),
  Flask: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <path d="M9 3h6M10 3v5L5 17a2 2 0 001.8 2.9h10.4A2 2 0 0019 17l-5-9V3"/>
      <path d="M6.5 14.5h11"/>
    </svg>
  ),
  React: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <circle cx="12" cy="12" r="2"/>
      <ellipse cx="12" cy="12" rx="10" ry="4"/>
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/>
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>
    </svg>
  ),
  Pandas: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
      <rect x="3" y="3" width="7" height="18" rx="1"/>
      <rect x="14" y="3" width="7" height="18" rx="1"/>
      <path d="M3 9h7M3 15h7M14 9h7M14 15h7"/>
    </svg>
  ),
}

const TECH = [
  { name: 'Python',       desc: 'Data processing & ML pipeline' },
  { name: 'XGBoost',      desc: 'Best-performing classifier' },
  { name: 'scikit-learn', desc: 'Preprocessing & evaluation' },
  { name: 'Flask',        desc: 'REST API backend' },
  { name: 'React',        desc: 'Frontend interface' },
  { name: 'Pandas',       desc: 'Data manipulation' },
]

export default function AboutPage() {
  return (
    <div className={styles.page}>
      {/* Header */}
      <div className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.headerIcon}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </div>
          <div>
            <h1 className={styles.title}>About SmartFertilizer</h1>
            <p className={styles.subtitle}>AI-powered fertilizer recommendation system for rice crop management</p>
          </div>
        </div>
      </div>

      <div className={styles.content}>

        {/* Stats */}
        <div className={styles.statsGrid}>
          {STATS.map(s => (
            <div key={s.label} className={styles.statCard}>
              <div className={styles.statValue}>{s.value}</div>
              <div className={styles.statLabel}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* About the system */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>What is SmartFertilizer?</h2>
          <div className={styles.aboutGrid}>
            <div className={styles.aboutText}>
              <p>
                SmartFertilizer is an AI-powered crop nutrient advisory system that recommends
                the best fertilizer and application rate for rice crops based on soil conditions
                and environmental factors.
              </p>
              <p style={{ marginTop: 14 }}>
                The system uses a trained <strong>XGBoost machine learning model</strong> that
                was built on <strong>30,300 agronomically-sound records</strong>, each following
                real-world fertilizer science rules to ensure accurate, reliable predictions.
              </p>
              <p style={{ marginTop: 14 }}>
                It predicts both the <strong>specific fertilizer</strong> (e.g., DAP, Urea, MOP)
                and the <strong>fertilizer nutrient group</strong> (e.g., Nitrogen-Based, Balanced-NPK)
                with confidence scores for each prediction.
              </p>
            </div>
            <div className={styles.objectiveCard}>
              <h3 className={styles.objectiveTitle}>System Objectives</h3>
              {[
                'Reduce fertilizer overuse and waste',
                'Improve crop yield for rice farmers',
                'Provide accessible AI recommendations',
                'Support sustainable farming practices',
                'Give confidence scores for transparency',
              ].map(o => (
                <div key={o} className={styles.objective}>
                  <svg viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd"/>
                  </svg>
                  {o}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Fertilizer reference table */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Fertilizer Reference Guide</h2>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Fertilizer</th>
                  <th>Formula</th>
                  <th>Group</th>
                  <th>When Applied</th>
                </tr>
              </thead>
              <tbody>
                {FERTILIZERS.map(f => (
                  <tr key={f.name}>
                    <td>
                      <span className={styles.fertDot} style={{ background: f.color }} />
                      <strong>{f.name}</strong>
                    </td>
                    <td><code className={styles.code}>{f.formula}</code></td>
                    <td>
                      <span className={styles.groupTag} style={{ background: f.color + '20', color: f.color, border: `1px solid ${f.color}44` }}>
                        {f.group}
                      </span>
                    </td>
                    <td className={styles.ruleCell}>{f.rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Technologies */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Technologies Used</h2>
          <div className={styles.techGrid}>
            {TECH.map(t => (
              <div key={t.name} className={styles.techCard}>
                <span className={styles.techIcon}>{TECH_ICONS[t.name]}</span>
                <div className={styles.techName}>{t.name}</div>
                <div className={styles.techDesc}>{t.desc}</div>
              </div>
            ))}
          </div>
        </div>

        {/* NPK threshold guide */}
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>NPK Level Thresholds</h2>
          <p className={styles.threshNote}>The system automatically classifies your ppm readings into Low / Adequate / High:</p>
          <div className={styles.threshGrid}>
            {[
              { nutrient: 'Nitrogen (N)', low: '< 100 ppm', adequate: '100 – 200 ppm', high: '> 200 ppm' },
              { nutrient: 'Phosphorus (P)', low: '< 25 ppm', adequate: '25 – 50 ppm',  high: '> 50 ppm' },
              { nutrient: 'Potassium (K)', low: '< 50 ppm',  adequate: '50 – 150 ppm', high: '> 150 ppm' },
            ].map(t => (
              <div key={t.nutrient} className={styles.threshCard}>
                <div className={styles.threshNutrient}>{t.nutrient}</div>
                <div className={styles.threshRow}><span className={styles.badgeLow}>Low</span>{t.low}</div>
                <div className={styles.threshRow}><span className={styles.badgeAdequate}>Adequate</span>{t.adequate}</div>
                <div className={styles.threshRow}><span className={styles.badgeHigh}>High</span>{t.high}</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  )
}
