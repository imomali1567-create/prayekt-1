import GameCard from './GameCard'

function FavoritesPage({
  favoriteGames,
  onRename,
  onDelete,
  onToggleTop,
  onToggleFavorite,
}) {
  return (
    <section aria-label="Sevimli o'yinlar sahifasi">
      <header className="app__header">
        <span className="app__badge">Sevimlilar: {favoriteGames.length} ta</span>
        <h1>Sevimli o‘yinlar</h1>
        <p className="app__subtitle">
          <code>/favorites</code> sahifasi — tanlangan sevimli o‘yinlar ro‘yxati
        </p>
      </header>

      {favoriteGames.length === 0 ? (
        <div className="empty-state">Hali sevimli yo'q</div>
      ) : (
        <section className="games-grid" aria-label="Sevimli o'yinlar kartochkalari">
          {favoriteGames.map((game) => (
            <GameCard
              key={game.id}
              id={game.id}
              name={game.name}
              players={game.players}
              emoji={game.emoji}
              genre={game.genre}
              isTop={game.isTop}
              isFavorite={true}
              onRename={onRename}
              onDelete={onDelete}
              onToggleTop={onToggleTop}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </section>
      )}
    </section>
  )
}

export default FavoritesPage
