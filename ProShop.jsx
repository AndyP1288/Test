// FILE: /src/components/ProShop.jsx
import React, { useState } from 'react'

/* Pro Shop mini-game
   - Simple shop management UI: sell balls, rent clubs, set price and restock
   - Customers arrive at random intervals with budgets and preferences
*/

const ITEMS = [
  { id: 'balls', name: 'Golf Balls', basePrice: 4 },
  { id: 'glove', name: 'Glove', basePrice: 18 },
  { id: 'clubrent', name: 'Club Rental', basePrice: 12 }
]

export default function ProShop() {
  const [money, setMoney] = useState(250)
  const [inventory, setInventory] = useState({ balls: 50, glove: 10, clubrent: 5 })
  const [priceMultiplier, setPriceMultiplier] = useState(1)
  const [messages, setMessages] = useState([])

  const customerArrive = () => {
    const item = ITEMS[Math.floor(Math.random() * ITEMS.length)]
    const willBuy = Math.random() < 0.75
    if (willBuy && inventory[item.id] > 0) {
      const price = Math.round(item.basePrice * priceMultiplier)
      setInventory(i => ({ ...i, [item.id]: i[item.id] - 1 }))
      setMoney(m => m + price)
      setMessages(m => [`Sold ${item.name} for $${price}`, ...m].slice(0, 6))
    } else {
      setMessages(m => [`Customer left (no purchase)`, ...m].slice(0, 6))
    }
  }

  return (
    <div style={{ display: 'flex', gap: 16 }}>
      <div className="menu-card" style={{ width: 360 }}>
        <h3>Pro Shop Manager</h3>
        <p>Manage inventory, set prices, and serve customers.</p>
        <div style={{ marginTop: 12 }}>
          <div><strong>Money:</strong> ${money}</div>
          <div style={{ marginTop: 8 }}>
            <label>Price multiplier: {priceMultiplier.toFixed(2)}</label>
            <input type="range" min="0.6" max="2.0" step="0.05" value={priceMultiplier} onChange={(e) => setPriceMultiplier(Number(e.target.value))} />
          </div>
        </div>
        <div style={{ marginTop: 12 }}>
          <h4>Inventory</h4>
          {ITEMS.map(it => (
            <div key={it.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <div>{it.name}</div>
              <div>{inventory[it.id]}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 12 }}>
          <button className="nav-btn primary" onClick={() => { customerArrive() }}>Simulate Customer</button>
          <button className="nav-btn" style={{ marginLeft: 8 }} onClick={() => setInventory({ balls: 50, glove: 10, clubrent: 5 })}>Restock</button>
        </div>
      </div>

      <div className="menu-card" style={{ flex: 1 }}>
        <h4>Activity</h4>
        <div>
          {messages.length === 0 ? <p>No recent activity</p> : messages.map((m, i) => <div key={i} style={{ padding: 6, borderBottom: '1px solid #eef' }}>{m}</div>)}
        </div>
      </div>
    </div>
  )
}
