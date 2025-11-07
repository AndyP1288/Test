// FILE: /src/App.jsx
import React, { useState } from 'react'
import ProGolferWorld from './components/ProGolferWorldNew'
import Hub from './components/Hub'
import Groundskeeper from './components/Groundskeeper'
import CaddieCaddy from './components/CaddieCaddy'
import ProShop from './components/ProShop'
import Marshal from './components/Marshal'
import TournamentDirector from './components/TournamentDirector'

const SCREENS = {
  HUB: 'hub',
  PLAY: 'play',
  GROUNDS: 'groundskeeper',
  CADDIE: 'caddie',
  PROSHOP: 'proshop',
  MARSHAL: 'marshal',
  TOURN: 'tournament',
}

export default function App() {
  const [screen, setScreen] = useState(SCREENS.HUB)

  const renderScreen = () => {
    switch (screen) {
      case SCREENS.PLAY:
        return <ProGolferWorld />
      case SCREENS.GROUNDS:
        return <Groundskeeper />
      case SCREENS.CADDIE:
        return <CaddieCaddy />
      case SCREENS.PROSHOP:
        return <ProShop />
      case SCREENS.MARSHAL:
        return <Marshal />
      case SCREENS.TOURN:
        return <TournamentDirector />
      case SCREENS.HUB:
      default:
        return <Hub onNavigate={setScreen} screens={SCREENS} />
    }
  }

  return (
    <div className="app-root">
      <header className="app-header">
        <h1>Golf Worlds</h1>
        <p className="subtitle">A suite of five golf-course role games plus the main golf simulator.</p>
      </header>

      <main className="app-main">
        {renderScreen()}
      </main>

      <footer className="app-footer">
        <small>Use the hub to switch games. Built with React + Vite.</small>
      </footer>
    </div>
  )
}
