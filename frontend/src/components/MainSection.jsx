import InputForm from './InputForm'
import ResultPanel from './ResultPanel'
import styles from './MainSection.module.css'

export default function MainSection({ result, setResult, loading, setLoading, error, setError }) {
  return (
    <section className={styles.section}>
      <div className={styles.grid}>
        <InputForm
          setResult={setResult}
          loading={loading}
          setLoading={setLoading}
          setError={setError}
        />
        <ResultPanel result={result} loading={loading} error={error} />
      </div>
    </section>
  )
}
