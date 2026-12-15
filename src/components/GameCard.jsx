import { useEffect, useState } from 'react'

function GameCard({ name, players, emoji, genre }) {
  const [likes, setLikes] = useState(0)
  const [sevimli, setSevimli] = useState(false)

  useEffect(() => {
    console.log('Kartochka chiqdi')
  }, [])

  useEffect(() => {
    document.title = `${likes} like`
  }, [likes])

  return (
    <article className={`game-card ${sevimli ? 'game-card--favorite' : ''}`}>
      <div className="game-card__emoji" aria-hidden="true">
        {emoji}
      </div>
      <div className="game-card__body">
        <div className="game-card__header">
          <h2 className="game-card__title">{name}</h2>
          <span className="game-card__genre">{genre}</span>
        </div>
        <p className="game-card__players">
          <span className="game-card__label">O‘yinchilar:</span> {players}
        </p>
        <div className="game-card__actions">
          <button
            type="button"
            className="game-card__btn"
            onClick={() => setLikes((prev) => prev + 1)}
          >
            👍 {likes}
          </button>
          <button
            type="button"
            className={`game-card__btn ${sevimli ? 'game-card__btn--active' : ''}`}
            onClick={() => setSevimli((prev) => !prev)}
            aria-pressed={sevimli}
          >
            {sevimli ? '⭐ Sevimli' : '☆ Sevimli'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default GameCard
