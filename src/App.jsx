import GameCard from './components/GameCard'
import './App.css'

function App() {
  return (
    <main className="app">
      <header className="app__header">
        <span className="app__badge">Sevimli o‘yinlarim</span>
        <h1>O‘yinlar kartochkalari</h1>
        <p className="app__subtitle">
          Har bir o‘yin alohida <code>GameCard</code> komponenti orqali chiqarilgan
        </p>
      </header>

      <section className="games-grid" aria-label="O'yinlar ro'yxati">
        <GameCard name="Minecraft" emoji="⛏️" rating="4.9" />
        <GameCard name="Counter-Strike 2" emoji="🎯" rating="4.8" />
        <GameCard name="GTA V" emoji="🚗" rating="4.7" />
      </section>
    </main>
  )
}

export default App
