import { useState } from 'react'
import axios from 'axios'
import styles from './InputForm.module.css'

const API = ''  // relative — works via Vite proxy in dev and same-origin in production

const DEFAULTS = {
  nitrogen_ppm:    '',
  phosphorus_ppm:  '',
  potassium_ppm:   '',
  soil_ph:         '',
  rainfall_mm:     '',
  temperature:     '',
  crop_type:       'Rice',
  soil_type:       'Clay',
  growth_stage:    'Vegetative',
  season:          'Summer',
  soil_moisture:   '40',
  estimated_yield: '4.5',
}

function Field({ label, name, value, onChange, placeholder, type = 'number', min, max, step = 'any' }) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      <input
        className={styles.input}
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
        autoComplete="off"
      />
    </div>
  )
}

function Select({ label, name, value, onChange, options }) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      <div className={styles.selectWrap}>
        <select className={styles.select} name={name} value={value} onChange={onChange}>
          {options.map(o => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
        <svg className={styles.chevron} viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd"/>
        </svg>
      </div>
    </div>
  )
}

export default function InputForm({ setResult, loading, setLoading, setError }) {
  const [form, setForm] = useState(DEFAULTS)
  const [showAdvanced, setShowAdvanced] = useState(false)

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setError(null)
    setResult(null)

    const required = ['nitrogen_ppm', 'phosphorus_ppm', 'potassium_ppm', 'soil_ph', 'rainfall_mm', 'temperature']
    for (const k of required) {
      if (!form[k] || isNaN(Number(form[k]))) {
        setError(`Please fill in all required fields (${k.replace(/_/g, ' ')}).`)
        return
      }
    }

    setLoading(true)
    try {
      const payload = {
        nitrogen_ppm:    Number(form.nitrogen_ppm),
        phosphorus_ppm:  Number(form.phosphorus_ppm),
        potassium_ppm:   Number(form.potassium_ppm),
        soil_ph:         Number(form.soil_ph),
        rainfall_mm:     Number(form.rainfall_mm),
        temperature:     Number(form.temperature),
        soil_type:       form.soil_type,
        growth_stage:    form.growth_stage,
        season:          form.season,
        soil_moisture:   Number(form.soil_moisture),
        estimated_yield: Number(form.estimated_yield),
      }
      const { data } = await axios.post(`${API}/predict`, payload)
      if (data.success) {
        setResult(data)
      } else {
        setError(data.error || 'Prediction failed. Please try again.')
      }
    } catch (err) {
      setError('Cannot connect to the API. Make sure the Flask server is running: python app.py')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <span className={styles.headerIcon}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 2a7 7 0 017 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 017-7z"/>
            <circle cx="12" cy="9" r="2.5"/>
          </svg>
        </span>
        <h2 className={styles.cardTitle}>Soil &amp; Environment Inputs</h2>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        {/* Row 1: NPK */}
        <div className={styles.row3}>
          <Field label="Nitrogen (N) (ppm)"   name="nitrogen_ppm"   value={form.nitrogen_ppm}   onChange={handleChange} placeholder="e.g. 45"  min="0" max="500"/>
          <Field label="Phosphorus (P) (ppm)" name="phosphorus_ppm" value={form.phosphorus_ppm} onChange={handleChange} placeholder="e.g. 20"  min="0" max="200"/>
          <Field label="Potassium (K) (ppm)"  name="potassium_ppm"  value={form.potassium_ppm}  onChange={handleChange} placeholder="e.g. 60"  min="0" max="400"/>
        </div>

        {/* Row 2: pH, Rainfall, Temp */}
        <div className={styles.row3}>
          <Field label="Soil pH"          name="soil_ph"     value={form.soil_ph}     onChange={handleChange} placeholder="e.g. 6.5" min="3" max="10" step="0.1"/>
          <Field label="Rainfall (mm)"    name="rainfall_mm" value={form.rainfall_mm} onChange={handleChange} placeholder="e.g. 800" min="0" max="3000"/>
          <Field label="Temperature (°C)" name="temperature" value={form.temperature} onChange={handleChange} placeholder="e.g. 24"  min="-10" max="55"/>
        </div>

        {/* Crop Type */}
        <Select
          label="Crop Type"
          name="crop_type"
          value={form.crop_type}
          onChange={handleChange}
          options={[
            { value: 'Rice',   label: 'Rice' },
            { value: 'Wheat',  label: 'Wheat' },
            { value: 'Maize',  label: 'Maize' },
          ]}
        />

        {/* Advanced toggle */}
        <button
          type="button"
          className={styles.advancedToggle}
          onClick={() => setShowAdvanced(v => !v)}
        >
          <svg viewBox="0 0 20 20" fill="currentColor" style={{ transform: showAdvanced ? 'rotate(180deg)' : 'none', transition: '.2s' }}>
            <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 11.17l3.71-3.94a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z" clipRule="evenodd"/>
          </svg>
          {showAdvanced ? 'Hide' : 'Show'} Advanced Options
        </button>

        {showAdvanced && (
          <div className={styles.advanced}>
            <div className={styles.row3}>
              <Select label="Soil Type" name="soil_type" value={form.soil_type} onChange={handleChange}
                options={[
                  { value: 'Clay',  label: 'Clay' },
                  { value: 'Silt',  label: 'Silt' },
                  { value: 'Loam',  label: 'Loam' },
                  { value: 'Sandy', label: 'Sandy' },
                ]}
              />
              <Select label="Growth Stage" name="growth_stage" value={form.growth_stage} onChange={handleChange}
                options={[
                  { value: 'Sowing',    label: 'Sowing' },
                  { value: 'Vegetative',label: 'Vegetative' },
                  { value: 'Flowering', label: 'Flowering' },
                ]}
              />
              <Select label="Season" name="season" value={form.season} onChange={handleChange}
                options={[
                  { value: 'Spring', label: 'Spring' },
                  { value: 'Summer', label: 'Summer' },
                  { value: 'Winter', label: 'Winter' },
                ]}
              />
            </div>
            <div className={styles.row2}>
              <Field label="Soil Moisture (%)"       name="soil_moisture"   value={form.soil_moisture}   onChange={handleChange} placeholder="e.g. 40" min="0" max="100"/>
              <Field label="Est. Yield (ton/ha)"     name="estimated_yield" value={form.estimated_yield} onChange={handleChange} placeholder="e.g. 4.5" min="0" max="15" step="0.1"/>
            </div>
          </div>
        )}

        <button type="submit" className={styles.submitBtn} disabled={loading}>
          {loading ? (
            <>
              <span className={styles.spinner} /> Analyzing...
            </>
          ) : (
            <>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 2a7 7 0 017 7c0 5.25-7 13-7 13S5 14.25 5 9a7 7 0 017-7z"/>
                <circle cx="12" cy="9" r="2.5"/>
              </svg>
              Get Recommendation
            </>
          )}
        </button>

        <div className={styles.hint}>
          <svg viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z" clipRule="evenodd"/>
          </svg>
          Enter accurate soil and environment data to get the best recommendation.
        </div>
      </form>
    </div>
  )
}
