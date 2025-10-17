import { useState } from 'react'

export default function App() {
  const [h, setH] = useState('')
  const [w, setW] = useState('')
  const bmi = h && w ? (w / ((h / 100) ** 2)).toFixed(1) : ''

  return (
    <div style={{ textAlign: 'center', marginTop: 60 }}>
      <h2>BMI Calculator</h2>
      <input placeholder="Height (cm)" onChange={e => setH(e.target.value)} />
      <input placeholder="Weight (kg)" onChange={e => setW(e.target.value)} />
      <p>{bmi && `Your BMI: ${bmi}`}</p>
    </div>
  )
}
