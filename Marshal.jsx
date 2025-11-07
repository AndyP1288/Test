// FILE: /src/components/Marshal.jsx
import React, { useState, useEffect } from 'react'

/* Marshal mini-game
   - Manage tee times and dispatch marshals to slow groups
   - Simplified simulation of groups and marshals
*/

function randomGroup() {
  return { id: Math.random().toString(36).slice(2, 7), pace: 1 + Math.random() * 3, location: Math.floor(Math.random() * 18) }
}

export default function Marshal() {
  const [groups, setGroups] = useState([randomGroup(), randomGroup(), randomGroup()])
  const [marshals, setMarshals] = useState(2)
  const [alerts, setAlerts] = useState([])

  useEffect(() => {
    const t = setInterval(() => {
      // progress groups and occasionally create a slow down
      setGroups(g => g.map(gr => ({ ...gr, location: (gr.location + gr.pace) % 18, pace: gr.pace * (Math.random() < 0.02 ? 1.5 : 1) })))
      if (Math.random() < 0.08) setAlerts(a => [`Slow group reported at hole ${Math.floor(Math.random() * 18)}`, ...a].slice(0,6))
    }, 1500)
    return () => clearInterval(t)
  }, [])

  const dispatch = (hole) => {
    setAlerts(a => [`Marshal dispatched to hole ${hole}`, ...a].slice(0,6))
    // speed up groups at that hole
    setGroups(g => g.map(gr => gr.location === hole ? { ...gr, pace: Math.max(0.5, gr.pace - 0.8) } : gr))
  }

  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <div className="menu-card" style={{ width: 380 }}>
        <h3>Course Marshal</h3>
        <p>Monitor groups and dispatch marshals to keep play moving.</p>
        <div style={{ marginTop: 12 }}>
          <div><strong>Available marshals:</strong> {marshals}</div>
          <div style={{ marginTop: 8 }}>
            <button className="nav-btn" onClick={() => setMarshals(m => m + 1)}>Hire Marshal</button>
            <button className="nav-btn" onClick={() => setMarshals(m => Math.max(0, m - 1))} style={{ marginLeft: 8 }}>Release</button>
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <h4>Groups</h4>
          {groups.map(g => (
            <div key={g.id} style={{ padding: 8, borderBottom: '1px solid #eef' }}>
              <div><strong>{g.id}</strong> — hole {Math.floor(g.location)}</div>
              <div>Estimated pace: {g.pace.toFixed(1)}</div>
              <div style={{ marginTop: 6 }}><button className="nav-btn" onClick={() => dispatch(Math.floor(g.location))}>Dispatch Marshal</button></div>
            </div>
          ))}
        </div>
      </div>

      <div className="menu-card" style={{ flex: 1 }}>
        <h4>Alerts</h4>
        {alerts.length === 0 ? <p>No alerts</p> : alerts.map((a, i) => <div key={i} style={{ padding: 8, borderBottom: '1px solid #eef' }}>{a}</div>)}
      </div>
    </div>
  )
}
