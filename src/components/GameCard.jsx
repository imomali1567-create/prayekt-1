function GameCard({ name, emoji, rating }) {
  return (
    <article className="game-card">
      <div className="game-card__emoji" aria-hidden="true">
        {emoji}
      </div>
      <div className="game-card__body">
        <div className="game-card__header">
          <h2 className="game-card__title">{name}</h2>
          <span className="game-card__rating">⭐ {rating}</span>
        </div>
      </div>
    </article>
  )
}

export default GameCard
