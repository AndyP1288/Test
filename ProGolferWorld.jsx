// FILE: /src/components/ProGolferWorld.jsx
import React, { useRef, useEffect, useState } from 'react'

/*
  ProGolferWorld.jsx
  - Implements a canvas-based 2D golf course with basic physics
  // FILE: /src/components/ProGolferWorld.jsx
  import React, { useRef, useEffect, useState } from 'react'

  /*
    ProGolferWorld.jsx
    - Implements a canvas-based 2D golf course with basic physics
    - Controls: angle slider (0-90), power slider (0-100), swing button
    - Physics include gravity, air resistance, ground friction, bounces
    - Obstacles (circles and rectangles) and a hole
    - Smooth animations using requestAnimationFrame
  */

  const DEFAULTS = {
    ballRadius: 8,
    restitution: 0.5, // bounce energy retention
    gravity: 1800, // px/s^2
    airDrag: 0.002, // proportional drag
    groundFriction: 0.995, // horizontal velocity multiplier when on ground
    minSpeedToStop: 6, // px/s
  }

  function clamp(v, a, b) {
    return Math.max(a, Math.min(b, v))
  }

  export default function ProGolferWorld() {
    const canvasRef = useRef(null)
    const rafRef = useRef(null)
    const lastTimeRef = useRef(null)

    // UI states
    const [angle, setAngle] = useState(35) // degrees
    const [power, setPower] = useState(60) // 0-100
    const [isPlaying, setIsPlaying] = useState(false)
    const [strokes, setStrokes] = useState(0)
    const [holesCompleted, setHolesCompleted] = useState(0)
    const [showTrajectory, setShowTrajectory] = useState(true)

    // Game state refs (mutable refs for performance)
    const ballRef = useRef({ x: 140, y: 0, vx: 0, vy: 0 })
    const settingsRef = useRef(DEFAULTS)

    // FILE: /src/components/ProGolferWorld.jsx
    // Minimal shim that re-exports the new, clean implementation so the workspace linter/build
    // doesn't fail while keeping the original import path stable.
    export { default } from './ProGolferWorldNew'
      positions.push({ x: temp.x, y: temp.y })
      if (temp.y + s.ballRadius > groundY) break
    }

    // draw line
    ctx.beginPath()
    ctx.strokeStyle = 'rgba(255,255,255,0.6)'
    ctx.lineWidth = 2
    for (let i = 0; i < positions.length; i++) {
      const p = positions[i]
      if (i === 0) ctx.moveTo(p.x, p.y)
      else ctx.lineTo(p.x, p.y)
    }
    ctx.stroke()
  }

  // UI handlers
  const onResetClick = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    resetBall(canvas)
  }

  return (
    <div className="golf-world">
      <div className="canvas-wrap">
        <canvas ref={canvasRef} className="golf-canvas" />
      </div>

      <aside className="controls">
        <div className="control-row">
          <label>Angle: {angle}°</label>
          <input
            type="range"
            min="0"
            max="90"
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
            disabled={isPlaying}
          />
        </div>

        <div className="control-row">
          <label>Power: {power}%</label>
          <input
            type="range"
            min="0"
            max="100"
            value={power}
            onChange={(e) => setPower(Number(e.target.value))}
            disabled={isPlaying}
          />
        </div>

        <div className="control-row actions">
          <button onClick={swing} disabled={isPlaying} className="swing-btn">Swing</button>
          <button onClick={onResetClick} className="reset-btn">Reset</button>
        </div>

        <div className="status">
          <div>Strokes: <strong>{strokes}</strong></div>
          <div>Holes completed: <strong>{holesCompleted}</strong></div>
          <label className="traj-toggle"><input type="checkbox" checked={showTrajectory} onChange={(e) => setShowTrajectory(e.target.checked)} /> Show trajectory</label>
        </div>
      </aside>
    </div>
  )
}
