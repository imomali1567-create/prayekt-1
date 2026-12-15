import { useState } from 'react'
import { Link, NavLink, Route, Routes } from 'react-router-dom'
import FavoritesPage from './components/FavoritesPage'
import GameCard from './components/GameCard'
import PostsCrud from './components/PostsCrud'
import UsersList from './components/UsersList'
import './App.css'

const initialGames = [
  {
    id: 1,
    name: 'Minecraft',
    players: '1–100 o‘yinchi',
    emoji: '⛏️',
    genre: 'Sandbox',
    isTop: true,
  },
  {
    id: 2,
    name: 'Counter-Strike 2',
    players: '5v5 jamoaviy',
    emoji: '🎯',
    genre: 'Shooter',
    isTop: true,
  },
  {
    id: 3,
    name: 'Shaxmat',
    players: '2 o‘yinchi',
    emoji: '♟️',
    genre: 'Strategiya',
    isTop: false,
  },
  {
    id: 4,
    name: 'GTA V',
    players: '1–30 o‘yinchi',
    emoji: '🚗',
    genre: 'Action',
    isTop: false,
  },
  {
    id: 5,
    name: 'EA FC 25',
    players: '1–4 o‘yinchi',
    emoji: '⚽',
    genre: 'Sport',
    isTop: false,
  },
  {
    id: 6,
    name: 'Among Us',
    players: '4–15 o‘yinchi',
    emoji: '🚀',
    genre: 'Mantiqiy',
    isTop: false,
  },
  {
    id: 7,
    name: 'Dota 2',
    players: '5v5 jamoaviy',
    emoji: '⚔️',
    genre: 'MOBA',
    isTop: true,
  },
]

function App() {
  const [games, setGames] = useState(initialGames)
  const [favorites, setFavorites] = useState([])
  const [onlyTop, setOnlyTop] = useState(false)
  const [name, setName] = useState('')
  const [players, setPlayers] = useState('')
  const [genre, setGenre] = useState('')
  const [emoji, setEmoji] = useState('🎮')
  const [formError, setFormError] = useState('')

  function handleAddGame(event) {
    event.preventDefault()
    const trimmedName = name.trim()
    if (!trimmedName) {
      setFormError('Bo‘sh nom bilan o‘yin qo‘shib bo‘lmaydi!')
      return
    }

    const newGame = {
      id: Date.now(),
      name: trimmedName,
      players: players.trim() || '1–2 o‘yinchi',
      emoji: emoji.trim() || '🎮',
      genre: genre.trim() || 'Arcade',
      isTop: false,
    }

    setGames((prev) => [...prev, newGame])
    setName('')
    setPlayers('')
    setGenre('')
    setEmoji('🎮')
    setFormError('')
  }

  function handleRenameGame(id, yangi) {
    setGames((prev) =>
      prev.map((g) => (g.id === id ? { ...g, name: yangi } : g)),
    )
  }

  function handleDeleteGame(id) {
    setGames((prev) => prev.filter((g) => g.id !== id))
    setFavorites((prev) => prev.filter((favId) => favId !== id))
  }

  function handleToggleTop(id) {
    setGames((prev) =>
      prev.map((g) => (g.id === id ? { ...g, isTop: !g.isTop } : g)),
    )
  }

  function handleToggleFavorite(id) {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((favId) => favId !== id) : [...prev, id],
    )
  }

  const visibleGames = onlyTop ? games.filter((g) => g.isTop) : games
  const favoriteGames = games.filter((g) => favorites.includes(g.id))

  return (
    <div className="layout">
      <nav className="navbar" aria-label="Asosiy menyu">
        <Link to="/" className="navbar__brand">
          🎮 Robo Games
        </Link>
        <div className="navbar__links">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'navbar__link--active' : ''}`
            }
          >
            O‘yinlar
          </NavLink>
          <NavLink
            to="/favorites"
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'navbar__link--active' : ''}`
            }
          >
            Sevimlilar ({favoriteGames.length})
          </NavLink>
          <NavLink
            to="/posts"
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'navbar__link--active' : ''}`
            }
          >
            POST / PUT / DELETE
          </NavLink>
          <NavLink
            to="/users"
            className={({ isActive }) =>
              `navbar__link ${isActive ? 'navbar__link--active' : ''}`
            }
          >
            Foydalanuvchilar
          </NavLink>
        </div>
      </nav>

      <main className="app">
        <Routes>
          <Route
            path="/"
            element={
              <>
                <header className="app__header">
                  <span className="app__badge">
                    Ko‘rsatilmoqda: {visibleGames.length} / {games.length} ta o‘yin
                  </span>
                  <h1>Mening o‘yinlarim</h1>
                  <p className="app__subtitle">
                    Ro‘yxatdagi barcha o‘yinlar <code>games.map()</code> orqali chiqarilgan
                  </p>
                </header>

                <section className="toolbar" aria-label="O'yin qo'shish va filtrlash">
                  <form className="add-form" onSubmit={handleAddGame} noValidate>
                    <input
                      type="text"
                      className="add-form__input"
                      placeholder="O‘yin nomi *"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value)
                        if (formError) setFormError('')
                      }}
                    />
                    <input
                      type="text"
                      className="add-form__input"
                      placeholder="Janr (masalan: RPG)"
                      value={genre}
                      onChange={(e) => setGenre(e.target.value)}
                    />
                    <input
                      type="text"
                      className="add-form__input"
                      placeholder="O‘yinchilar (1–4)"
                      value={players}
                      onChange={(e) => setPlayers(e.target.value)}
                    />
                    <input
                      type="text"
                      className="add-form__input add-form__input--emoji"
                      placeholder="🎮"
                      value={emoji}
                      onChange={(e) => setEmoji(e.target.value)}
                      aria-label="Emoji"
                    />
                    <button type="submit" className="add-form__submit">
                      + Qo‘shish
                    </button>
                  </form>

                  <div className="toolbar__filters">
                    <button
                      type="button"
                      className={`filter-btn ${onlyTop ? 'filter-btn--active' : ''}`}
                      onClick={() => setOnlyTop((prev) => !prev)}
                      aria-pressed={onlyTop}
                    >
                      {onlyTop ? '🏆 Faqat Top (Yoqilgan)' : 'Faqat Top'}
                    </button>
                  </div>

                  {formError && (
                    <p className="add-form__error" role="alert">
                      {formError}
                    </p>
                  )}
                </section>

                {visibleGames.length === 0 ? (
                  <div className="empty-state">Hali o‘yin yo‘q</div>
                ) : (
                  <section className="games-grid" aria-label="O'yinlar kartochkalari">
                    {visibleGames.map((game) => (
                      <GameCard
                        key={game.id}
                        id={game.id}
                        name={game.name}
                        players={game.players}
                        emoji={game.emoji}
                        genre={game.genre}
                        isTop={game.isTop}
                        isFavorite={favorites.includes(game.id)}
                        onRename={handleRenameGame}
                        onDelete={handleDeleteGame}
                        onToggleTop={handleToggleTop}
                        onToggleFavorite={handleToggleFavorite}
                      />
                    ))}
                  </section>
                )}
              </>
            }
          />
          <Route
            path="/favorites"
            element={
              <FavoritesPage
                favoriteGames={favoriteGames}
                onRename={handleRenameGame}
                onDelete={handleDeleteGame}
                onToggleTop={handleToggleTop}
                onToggleFavorite={handleToggleFavorite}
              />
            }
          />
          <Route path="/posts" element={<PostsCrud />} />
          <Route path="/users" element={<UsersList />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
