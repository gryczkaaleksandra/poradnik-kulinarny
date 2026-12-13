export function FavoritesSection({ favorites, onSelectRecipe, onRemoveFavorite }) {
  return (
    <section id="ulubione-przepisy" className="card-section">
      <h3>{'<3'} Twoje ulubione przepisy ({favorites.length})</h3>
      {favorites.length === 0 ? (
        <p className="empty-info">
          Nie masz jeszcze zapisanych przepisów. Wyszukaj danie i kliknij serduszko!
        </p>
      ) : (
        <ul className="favorites-list">
          {favorites.map((item) => (
            <li key={item.id} className="favorite-item">
              <button
                type="button"
                className="favorite-link"
                onClick={() => onSelectRecipe(item)}
              >
                {item.nazwa}
              </button>
              <button
                type="button"
                className="favorite-remove"
                onClick={() => onRemoveFavorite(item.id)}
                title="Usuń z ulubionych"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}