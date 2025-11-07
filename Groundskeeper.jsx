// FILE: /src/components/Groundskeeper.jsx
import React, { useRef, useEffect, useState } from 'react'

/* Groundskeeper mini-game
   - Top-down grid of turf cells with quality 0..100
   - Tasks (mow, water, repair) spawn and you click cells to fix them
   - Keep average turf quality above threshold while timer counts down
*/

const GRID_W = 20
const GRID_H = 12
const CELL_SIZE = 44

export default function Groundskeeper() {
  const canvasRef = useRef(null)
  const [running, setRunning] = useState(false)
  const [timeLeft, setTimeLeft] = useState(90)
  const turfRef = useRef([])
  const tasksRef = useRef([])

  useEffect(() => {
    // init turf
    const turf = []
    for (let y = 0; y < GRID_H; y++) {
      const row = []
      for (let x = 0; x < GRID_W; x++) row.push(80 + Math.floor(Math.random() * 20))
      turf.push(row)
    }
    turfRef.current = turf
    spawnTask()
    draw()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    let timer
    if (running) {
      timer = setInterval(() => {
        setTimeLeft((t) => {
          if (t <= 1) {
            setRunning(false)
            clearInterval(timer)
            return 0
          }
          // degrade random cells slowly
          degradeTurf()
          return t - 1
        })
      }, 1000)
    }
    return () => clearInterval(timer)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running])

  const degradeTurf = () => {
    for (let i = 0; i < 3; i++) {
      const x = Math.floor(Math.random() * GRID_W)
      const y = Math.floor(Math.random() * GRID_H)
      turfRef.current[y][x] = Math.max(0, turfRef.current[y][x] - (2 + Math.floor(Math.random() * 6)))
    }
    spawnTaskIfNeeded()
    draw()
  }

  const spawnTaskIfNeeded = () => {
    if (tasksRef.current.length < 6 && Math.random() < 0.6) spawnTask()
  }

  const spawnTask = () => {
    const x = Math.floor(Math.random() * GRID_W)
    const y = Math.floor(Math.random() * GRID_H)
    const kind = ['mow', 'water', 'repair'][Math.floor(Math.random() * 3)]
    tasksRef.current.push({ x, y, kind, id: Math.random().toString(36).slice(2) })
    draw()
  }

  const draw = () => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    canvas.width = GRID_W * CELL_SIZE
    canvas.height = GRID_H * CELL_SIZE
    // background
    ctx.fillStyle = '#dff0d9'
    ctx.fillRect(0, 0, canvas.width, canvas.height)

    // draw turf cells
    for (let y = 0; y < GRID_H; y++) {
      for (let x = 0; x < GRID_W; x++) {
        const q = turfRef.current[y][x]
        const green = Math.floor(120 + (q / 100) * 80)
        ctx.fillStyle = `rgb(40, ${green}, 40)`
        ctx.fillRect(x * CELL_SIZE, y * CELL_SIZE, CELL_SIZE - 2, CELL_SIZE - 2)
      }
    }

    // draw tasks
    for (const t of tasksRef.current) {
      const cx = t.x * CELL_SIZE + CELL_SIZE / 2
      const cy = t.y * CELL_SIZE + CELL_SIZE / 2
      ctx.beginPath()
      ctx.fillStyle = t.kind === 'mow' ? '#fef08a' : t.kind === 'water' ? '#93c5fd' : '#fca5a5'
      ctx.arc(cx, cy, 12, 0, Math.PI * 2)
      ctx.fill()
      ctx.fillStyle = '#333'
      ctx.font = '12px sans-serif'
      ctx.fillText(t.kind[0].toUpperCase(), cx - 5, cy + 4)
    }

    // draw overlay
    ctx.fillStyle = 'rgba(0,0,0,0.6)'
    ctx.font = '14px sans-serif'
    const avg = averageTurf()
    ctx.fillText(`Time: ${timeLeft}s`, 8, canvas.height - 28)
    ctx.fillText(`Avg turf: ${avg.toFixed(0)}%`, 8, canvas.height - 8)
  }

  const averageTurf = () => {
    let sum = 0
    for (let y = 0; y < GRID_H; y++) for (let x = 0; x < GRID_W; x++) sum += turfRef.current[y][x]
    return sum / (GRID_W * GRID_H)
  }

  const onCanvasClick = (e) => {
    const rect = canvasRef.current.getBoundingClientRect()
    const x = Math.floor((e.clientX - rect.left) / CELL_SIZE)
    const y = Math.floor((e.clientY - rect.top) / CELL_SIZE)
    // apply tool: improve turf and clear nearby tasks
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const nx = x + dx
      const ny = y + dy
      if (nx >= 0 && nx < GRID_W && ny >= 0 && ny < GRID_H) {
        turfRef.current[ny][nx] = Math.min(100, turfRef.current[ny][nx] + 18)
      }
    }
    // remove tasks in cell
    tasksRef.current = tasksRef.current.filter(t => !(t.x === x && t.y === y))
    draw()
  }

  const startRound = () => {
    setTimeLeft(90)
    setRunning(true)
    // reduce tasks a bit
    tasksRef.current = []
    spawnTask()
    draw()
  }

  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
      <div className="menu-card">
        <h3>Groundskeeper</h3>
        <p>Click cells to tend turf. Keep the average turf quality high while the timer runs.</p>
        <div style={{ marginTop: 12 }}>
          <button className="nav-btn primary" onClick={startRound} disabled={running}>{running ? 'Running...' : 'Start Shift'}</button>
          <button className="nav-btn" style={{ marginLeft: 8 }} onClick={() => { turfRef.current.forEach((r,i)=>r.forEach((c,j)=> turfRef.current[i][j]=80+Math.floor(Math.random()*20))); draw() }}>Randomize</button>
        </div>
        <div style={{ marginTop: 12 }}>
          <p><strong>Time left:</strong> {timeLeft}s</p>
          <p><strong>Average turf:</strong> {averageTurf().toFixed(0)}%</p>
        </div>
      </div>

      <div>
        <canvas ref={canvasRef} onClick={onCanvasClick} style={{ cursor: 'pointer', borderRadius: 8 }} />
      </div>
    </div>
  )
}
