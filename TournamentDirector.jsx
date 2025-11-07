// FILE: /src/components/TournamentDirector.jsx
import React, { useState } from 'react'

/* Tournament Director
   - Design a simple tournament: choose pin difficulty and run a short simulated leaderboard
   - Provides simple replay visualization of simulated shots
*/

function simulatePlayerRound(name) {
  // simulate strokes randomly; lower is better
  const strokes = 60 + Math.floor(Math.random() * 20)
  return { name, strokes }
}

export default function TournamentDirector() {
  const [players, setPlayers] = useState(['Alice', 'Bob', 'Chen', 'Diana'].map(simulatePlayerRound))
  const [purse, setPurse] = useState(50000)

  const runEvent = () => {
    setPlayers(players.map(p => simulatePlayerRound(p.name)))
  }

  return (
    <div style={{ display: 'flex', gap: 12 }}>
      <div className="menu-card" style={{ width: 360 }}>
        <h3>Tournament Director</h3>
        <p>Run a quick simulated event and view the leaderboard.</p>
        <div style={{ marginTop: 12 }}>
          <div><strong>Purse:</strong> ${purse.toLocaleString()}</div>
          <div style={{ marginTop: 8 }}>
            <button className="nav-btn primary" onClick={runEvent}>Run Event</button>
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <h4>Players</h4>
          {players.map((p, i) => <div key={i} style={{ padding: 8, borderBottom: '1px solid #eef' }}>{p.name} — {p.strokes} strokes</div>)}
        </div>
      </div>

      <div className="menu-card" style={{ flex: 1 }}>
        <h4>Leaderboard</h4>
        <ol>
          {[...players].sort((a,b)=>a.strokes-b.strokes).map((p,i)=>(<li key={i}>{p.name} — {p.strokes}</li>))}
        </ol>
      </div>
    </div>
  )
}
