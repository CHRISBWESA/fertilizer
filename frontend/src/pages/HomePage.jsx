import { useState } from 'react'
import Hero from '../components/Hero'
import InputForm from '../components/InputForm'
import ResultPanel from '../components/ResultPanel'
import styles from './HomePage.module.css'

export default function HomePage({ addToHistory }) {
  const [result, setResult]   = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState(null)

  const handleResult = (data) => {
    setResult(data)
    addToHistory(data)
  }

  return (
    <>
      <Hero />
      <section className={styles.section}>
        <div className={styles.grid}>
          <InputForm
            setResult={handleResult}
            loading={loading}
            setLoading={setLoading}
            setError={setError}
          />
          <ResultPanel result={result} loading={loading} error={error} />
        </div>
      </section>
    </>
  )
}
