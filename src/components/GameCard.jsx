import { useEffect, useState } from 'react'

function GameCard({
  id,
  name,
  players,
  emoji,
  genre,
  isTop,
  isFavorite,
  onRename,
  onDelete,
  onToggleTop,
  onToggleFavorite,
}) {
  const [likes, setLikes] = useState(0)
  const [isEditing, setIsEditing] = useState(false)
  const [draftName, setDraftName] = useState(name)

  useEffect(() => {
    console.log('Kartochka chiqdi')
  }, [])

  useEffect(() => {
    document.title = `${likes} like`
  }, [likes])

  function handleSaveRename(event) {
    event.preventDefault()
    const trimmed = draftName.trim()
    if (!trimmed) return
    onRename(id, trimmed)
    setIsEditing(false)
  }

  return (
    <article className={`game-card ${isFavorite ? 'game-card--favorite' : ''}`}>
      <div className="game-card__top-row">
        <div className="game-card__emoji" aria-hidden="true">
          {emoji}
        </div>
        <div className="game-card__controls">
          <button
            type="button"
            className={`game-card__icon-btn ${isTop ? 'game-card__icon-btn--top' : ''}`}
            onClick={() => onToggleTop(id)}
            title="Top o'yin sifatida belgilash"
            aria-pressed={isTop}
          >
            {isTop ? '🏆 Top' : 'Top'}
          </button>
          <button
            type="button"
            className="game-card__icon-btn"
            onClick={() => {
              setDraftName(name)
              setIsEditing((prev) => !prev)
            }}
            aria-label={`${name} nomini tahrirlash`}
            title="Nomini o'zgartirish"
          >
            ✏️
          </button>
          <button
            type="button"
            className="game-card__icon-btn game-card__icon-btn--danger"
            onClick={() => onDelete(id)}
            aria-label={`${name} ni o'chirish`}
            title="O'chirish"
          >
            🗑️
          </button>
        </div>
      </div>

      <div className="game-card__body">
        {isEditing ? (
          <form className="game-card__edit-form" onSubmit={handleSaveRename}>
            <input
              type="text"
              className="game-card__edit-input"
              value={draftName}
              onChange={(e) => setDraftName(e.target.value)}
              aria-label="Yangi o'yin nomi"
              autoFocus
            />
            <button type="submit" className="game-card__save-btn">
              Saqlash
            </button>
          </form>
        ) : (
          <div className="game-card__header">
            <h2 className="game-card__title">{name}</h2>
            <span className="game-card__genre">{genre}</span>
          </div>
        )}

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
            className={`game-card__btn ${isFavorite ? 'game-card__btn--active' : ''}`}
            onClick={() => onToggleFavorite(id)}
            aria-pressed={isFavorite}
          >
            {isFavorite ? '⭐ Sevimlida' : '⭐ Sevimliga'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default GameCard
