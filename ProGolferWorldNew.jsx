// FILE: /src/components/ProGolferWorldNew.jsx
import React, { useRef, useEffect, useState } from 'react'

const DEFAULTS = {
  ballRadius: 8,
  restitution: 0.5,
  gravity: 1800,
  airDrag: 0.002,
  groundFriction: 0.995,
  minSpeedToStop: 6,
}

function clamp(v, a, b) { return Math.max(a, Math.min(b, v)) }

export default function ProGolferWorldNew() {
  const canvasRef = useRef(null)
  const rafRef = useRef(null)
  const lastTimeRef = useRef(null)
  const [angle, setAngle] = useState(35)
  const [power, setPower] = useState(60)
  const [isPlaying, setIsPlaying] = useState(false)
  const [strokes, setStrokes] = useState(0)
  const [holesCompleted, setHolesCompleted] = useState(0)
  const [showTrajectory, setShowTrajectory] = useState(true)
  const ballRef = useRef({ x: 140, y: 0, vx: 0, vy: 0 })
  const settingsRef = useRef(DEFAULTS)
  const levelRef = useRef({ hole: { x: 1000, yOffset: 0.75, radius: 14 }, obstacles: [], teeX: 140 })
  const strokesRef = useRef(0)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    function resize() {
      const parent = canvas.parentElement
      const rect = parent.getBoundingClientRect()
      const dpr = window.devicePixelRatio || 1
      canvas.width = Math.max(800, rect.width) * dpr
      canvas.height = Math.max(500, rect.height) * dpr
      canvas.style.width = rect.width + 'px'
      canvas.style.height = rect.height + 'px'
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const groundY = canvas.height / dpr * 0.75
      ballRef.current.y = groundY - settingsRef.current.ballRadius
      ballRef.current.x = levelRef.current.teeX
    }
    resize()
    window.addEventListener('resize', resize)
    return () => window.removeEventListener('resize', resize)
  }, [])

  const physicsStep = (dt, canvas) => {
    const s = settingsRef.current
    const ball = ballRef.current
    const groundY = canvas.height / (window.devicePixelRatio || 1) * 0.75
    ball.vy += s.gravity * dt
    const vMag = Math.hypot(ball.vx, ball.vy)
    if (vMag > 0) {
      const drag = s.airDrag * vMag * vMag
      ball.vx -= (drag * (ball.vx / vMag)) * dt
      ball.vy -= (drag * (ball.vy / vMag)) * dt
    }
    ball.x += ball.vx * dt
    ball.y += ball.vy * dt
    if (ball.y + s.ballRadius > groundY) {
      ball.y = groundY - s.ballRadius
      if (ball.vy > 0) {
        ball.vy = -ball.vy * s.restitution
        ball.vx *= 0.9
      }
      if (Math.abs(ball.vy) < 1) ball.vx *= s.groundFriction
    }
    const canvasWidth = canvas.width / (window.devicePixelRatio || 1)
    if (ball.x - s.ballRadius < 0) { ball.x = s.ballRadius; ball.vx = -ball.vx * s.restitution }
    if (ball.x + s.ballRadius > canvasWidth) { ball.x = canvasWidth - s.ballRadius; ball.vx = -ball.vx * s.restitution }
  }

  const renderFrame = (timestamp) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const now = timestamp || performance.now()
    const last = lastTimeRef.current || now
    const dt = Math.min(0.05, (now - last) / 1000)
    lastTimeRef.current = now
    const running = isPlaying || Math.hypot(ballRef.current.vx, ballRef.current.vy) > DEFAULTS.minSpeedToStop
    if (running) physicsStep(dt, canvas)
    const w = canvas.width / (window.devicePixelRatio || 1)
    const h = canvas.height / (window.devicePixelRatio || 1)
    ctx.clearRect(0, 0, w, h)
    const groundY = h * 0.75
    ctx.fillStyle = '#cfeefe'
    ctx.fillRect(0,0,w,h)
    ctx.fillStyle = '#72b26b'
    ctx.fillRect(0, groundY, w, h - groundY)
    const ball = ballRef.current
    ctx.beginPath(); ctx.fillStyle = '#fff'; ctx.arc(ball.x, ball.y, DEFAULTS.ballRadius, 0, Math.PI*2); ctx.fill();
    rafRef.current = requestAnimationFrame(renderFrame)
  }

  useEffect(() => { rafRef.current = requestAnimationFrame(renderFrame); return () => cancelAnimationFrame(rafRef.current) }, [isPlaying])

  const swing = () => {
    const speed = Math.hypot(ballRef.current.vx, ballRef.current.vy)
    if (speed > 1) return
    const angleRad = (angle * Math.PI) / 180
    const speedPx = 6 + power * 18
    ballRef.current.vx = Math.cos(angleRad) * speedPx
    ballRef.current.vy = -Math.sin(angleRad) * speedPx
    setIsPlaying(true)
    strokesRef.current += 1
    setStrokes(strokesRef.current)
  }

  const resetBall = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const dpr = window.devicePixelRatio || 1
    const groundY = canvas.height / dpr * 0.75
    ballRef.current.x = levelRef.current.teeX
    ballRef.current.y = groundY - settingsRef.current.ballRadius
    ballRef.current.vx = 0; ballRef.current.vy = 0
    setIsPlaying(false); strokesRef.current = 0; setStrokes(0)
  }

  return (
    <div className="golf-world">
      <div className="canvas-wrap"><canvas ref={canvasRef} className="golf-canvas" /></div>
      <aside className="controls">
        <div className="control-row"><label>Angle: {angle}°</label>
          <input type="range" min="0" max="90" value={angle} onChange={(e)=>setAngle(Number(e.target.value))} disabled={isPlaying} /></div>
        <div className="control-row"><label>Power: {power}%</label>
          <input type="range" min="0" max="100" value={power} onChange={(e)=>setPower(Number(e.target.value))} disabled={isPlaying} /></div>
        <div className="control-row actions"><button onClick={swing} className="swing-btn" disabled={isPlaying}>Swing</button>
        <button onClick={resetBall} className="reset-btn">Reset</button></div>
        <div className="status"><div>Strokes: <strong>{strokes}</strong></div><div>Holes: <strong>{holesCompleted}</strong></div></div>
      </aside>
    </div>
  )
}
