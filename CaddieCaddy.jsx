// FILE: /src/components/CaddieCaddy.jsx
import React, { useState } from 'react'

/* Caddie mini-game
   - Choose club and get advice. Optional timing mini-game to improve accuracy.
   - Simulates a single shot using a simplified physics model and shows landing.
*/

function simulateShot(angleDeg, power, wind = 0) {
  // simplified projectile on flat ground (no bounces)
  const g = 900
  const angle = angleDeg * Math.PI / 180
  const speed = 6 + power * 12
  const vx = Math.cos(angle) * speed + wind
  const vy0 = -Math.sin(angle) * speed
  const dt = 0.02
  let x = 0, y = 0, vx_ = vx, vy = vy0
  const pts = []
  for (let i = 0; i < 500; i++) {
    vy += g * dt
    x += vx_ * dt
    y += vy * dt
    pts.push({ x, y })
    if (y > 0 && i > 2 && vy > 0 && y > 200) break
  }
  return pts
}

export default function CaddieCaddy() {
  const [club, setClub] = useState('7-iron')
  const [angle, setAngle] = useState(40)
  const [power, setPower] = useState(60)
  const [wind, setWind] = useState(0)
  const [trajectory, setTrajectory] = useState([])
  const [resultText, setResultText] = useState('')

  const clubs = {
    'Driver': { recommended: 12 },
    '3-wood': { recommended: 18 },
    '5-wood': { recommended: 24 },
    '7-iron': { recommended: 40 },
    'Pitching wedge': { recommended: 48 }
  }

  const advise = () => {
    const rec = clubs[club].recommended
    setAngle(rec)
  }

  const takeShot = (withQTE = false) => {
    // optional timing-based QTE: user must click near a moving bar
    const pts = simulateShot(angle, power, wind / 10)
    setTrajectory(pts)
    const landed = pts[pts.length - 1]
    setResultText(`Landed at ${Math.round(landed.x)} px forward`)
  }

  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <div className="menu-card" style={{ flex: '0 0 360px' }}>
        <h3>Caddie — Club & Strategy</h3>
        <p>Pick a club or ask for advice, then take a simulated shot. Small timing skills can improve accuracy.</p>

        <label>Club</label>
        <select value={club} onChange={(e) => setClub(e.target.value)} style={{ width: '100%', padding: 8 }}>
          {Object.keys(clubs).map(c => <option key={c} value={c}>{c}</option>)}
        </select>

        <div style={{ marginTop: 8 }}>
          <button className="nav-btn" onClick={advise}>Ask for advice</button>
        </div>

        <div style={{ marginTop: 12 }}>
          <label>Angle: {angle}°</label>
          <input type="range" min="0" max="90" value={angle} onChange={(e) => setAngle(Number(e.target.value))} />
        </div>

        <div style={{ marginTop: 8 }}>
          <label>Power: {power}%</label>
          <input type="range" min="0" max="100" value={power} onChange={(e) => setPower(Number(e.target.value))} />
        </div>

        <div style={{ marginTop: 8 }}>
          <label>Wind: {wind.toFixed(1)}</label>
          <input type="range" min="-30" max="30" value={wind} onChange={(e) => setWind(Number(e.target.value))} />
        </div>

        <div style={{ marginTop: 12, display: 'flex', gap: 8 }}>
          <button className="nav-btn primary" onClick={() => takeShot(false)}>Take Shot</button>
        </div>

        <div style={{ marginTop: 12 }}>
          <strong>Result:</strong>
          <div style={{ marginTop: 8 }}>{resultText}</div>
        </div>
      </div>

      <div style={{ flex: 1 }} className="menu-card">
        <h4>Trajectory Preview</h4>
        <div style={{ width: '100%', height: 420, background: '#e9f6ff', borderRadius: 8, position: 'relative' }}>
          <svg viewBox="0 0 800 420" style={{ width: '100%', height: '100%' }}>
            <defs>
              <linearGradient id="g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#8dd3ff" /><stop offset="1" stopColor="#dfefff" /></linearGradient>
            </defs>
            <rect x="0" y="0" width="800" height="420" fill="url(#g)" rx="8" />
            {trajectory.length > 0 && (
              <polyline fill="none" stroke="#ffffff" strokeWidth="2" points={trajectory.map(p => `${p.x + 20},${Math.min(400, p.y + 20)}`).join(' ')} />
            )}
          </svg>
        </div>
      </div>
    </div>
  )
}
