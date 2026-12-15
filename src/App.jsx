import GameCard from './components/GameCard'
import './App.css'

const games = [
  {
    name: 'Minecraft',
    players: '1–100 o‘yinchi',
    emoji: '⛏️',
    genre: 'Sandbox',
  },
  {
    name: 'Counter-Strike 2',
    players: '5v5 jamoaviy',
    emoji: '🎯',
    genre: 'Shooter',
  },
  {
    name: 'Shaxmat',
    players: '2 o‘yinchi',
    emoji: '♟️',
    genre: 'Strategiya',
  },
  {
    name: 'GTA V',
    players: '1–30 o‘yinchi',
    emoji: '🚗',
    genre: 'Action',
  },
  {
    name: 'EA FC 25',
    players: '1–4 o‘yinchi',
    emoji: '⚽',
    genre: 'Sport',
  },
  {
    name: 'Among Us',
    players: '4–15 o‘yinchi',
    emoji: '🚀',
    genre: 'Mantiqiy',
  },
  {
    name: 'Dota 2',
    players: '5v5 jamoaviy',
    emoji: '⚔️',
    genre: 'MOBA',
  },
]

function App() {
  return (
    <main className="app">
      <header className="app__header">
        <span className="app__badge">Jami: {games.length} ta o‘yin</span>
        <h1>O‘yinlar ro‘yxati</h1>
        <p className="app__subtitle">
          Ro‘yxatdagi barcha o‘yinlar <code>games.map()</code> orqali chiqarilgan
        </p>
      </header>

      <section className="games-grid" aria-label="O'yinlar kartochkalari">
        {games.map((game) => (
          <GameCard
            key={game.name}
            name={game.name}
            players={game.players}
            emoji={game.emoji}
            genre={game.genre}
          />
        ))}
      </section>
    </main>
  )
}

export default App

