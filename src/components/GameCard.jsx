function GameCard({ name, players, emoji, genre }) {
  return (
    <article className="game-card">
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
      </div>
    </article>
  )
}

export default GameCard
