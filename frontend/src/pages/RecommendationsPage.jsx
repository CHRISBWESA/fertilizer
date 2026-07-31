import { useState } from 'react'
import InputForm from '../components/InputForm'
import ResultPanel from '../components/ResultPanel'
import styles from './RecommendationsPage.module.css'

export default function RecommendationsPage({ addToHistory }) {
  const [result, setResult]   = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  const handleResult = (data) => {
    setResult(data)
    addToHistory(data)
  }

  return (
    <div className={styles.page}>
      {/* Page Header */}
      <div className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.headerIcon}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2a7 7 0 017 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 017-7z"/>
              <circle cx="12" cy="9" r="2.5"/>
            </svg>
          </div>
          <div>
            <h1 className={styles.title}>Fertilizer Recommendations</h1>
            <p className={styles.subtitle}>
              Enter your soil conditions below to get an AI-powered fertilizer recommendation for your rice crop.
            </p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.grid}>
          <InputForm
            setResult={handleResult}
            loading={loading}
            setLoading={setLoading}
            setError={setError}
          />
          <ResultPanel result={result} loading={loading} error={error} />
        </div>

        {/* Guide cards */}
        <div className={styles.guide}>
          <h2 className={styles.guideTitle}>How to get accurate results</h2>
          <div className={styles.guideGrid}>
            {[
              {
                step: '1',
                title: 'Test your soil',
                desc: 'Use a soil testing kit or send a sample to a lab to get accurate NPK ppm values and pH.',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M9 3h6M10 3v5L5 17a2 2 0 001.8 2.9h10.4A2 2 0 0019 17l-5-9V3"/>
                    <path d="M6.5 14.5h11"/>
                  </svg>
                ),
              },
              {
                step: '2',
                title: 'Enter your readings',
                desc: 'Fill in the Nitrogen, Phosphorus, Potassium (ppm), soil pH, rainfall, and temperature values.',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <path d="M3 9h18M3 15h18M9 9v10M15 9v10"/>
                  </svg>
                ),
              },
              {
                step: '3',
                title: 'Set advanced options',
                desc: 'For even better accuracy, also set your soil type, crop growth stage, and current season.',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="12" cy="12" r="3"/>
                    <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z"/>
                  </svg>
                ),
              },
              {
                step: '4',
                title: 'Apply the recommendation',
                desc: 'Follow the recommended fertilizer type and application rate for optimal yield.',
                icon: (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                ),
              },
            ].map(c => (
              <div key={c.step} className={styles.guideCard}>
                <div className={styles.guideStep}>{c.step}</div>
                <div className={styles.guideIcon}>{c.icon}</div>
                <h3 className={styles.guideCardTitle}>{c.title}</h3>
                <p className={styles.guideCardDesc}>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
