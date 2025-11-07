// FILE: /src/components/Hub.jsx
import React from 'react'

export default function Hub({ onNavigate, screens }) {
  return (
    <div className="hub-grid">
      <div>
        <div className="menu-card">
          <h2>Golf Worlds Hub</h2>
          <p>Choose a role to play. Each mini-game is designed to be polished and tutorialized.</p>

          <div style={{ marginTop: 12 }} className="nav-grid">
            <button className="nav-btn" onClick={() => onNavigate(screens.PLAY)}>Play Golf</button>
            <button className="nav-btn" onClick={() => onNavigate(screens.GROUNDS)}>Groundskeeper</button>
            <button className="nav-btn" onClick={() => onNavigate(screens.CADDIE)}>Caddie</button>
            <button className="nav-btn" onClick={() => onNavigate(screens.PROSHOP)}>Pro Shop</button>
            <button className="nav-btn" onClick={() => onNavigate(screens.MARSHAL)}>Marshal</button>
            <button className="nav-btn" onClick={() => onNavigate(screens.TOURN)}>Tournament</button>
          </div>
        </div>

        <div className="menu-card" style={{ marginTop: 16 }}>
          <h3>How to play</h3>
          <ul>
            <li>Pick a role on the left.</li>
            <li>Each mini-game includes a short tutorial when you first open it.</li>
            <li>Progress carries little badges (local session only).</li>
          </ul>
        </div>
      </div>

      <aside className="menu-card">
        <h4>Quick tips</h4>
        <ol>
          <li>Groundskeeper: keep turf quality high to affect real golf shots.</li>
          <li>Caddie: choose clubs wisely; small timing plays matter.</li>
          <li>Pro Shop: manage inventory and satisfy customers.</li>
          <li>Marshal: dispatch marshals to maintain pace.</li>
          <li>Tournament: design pin positions and run the event.</li>
        </ol>
      </aside>
    </div>
  )
}
