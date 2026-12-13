export function RecipeResult({ recipe, notFound, isFavorite, onToggleFavorite }) {
  if (notFound) {
    return (
      <div id="wynik">
        <h3>:// Nie znaleziono przepisu ://</h3>
      </div>
    );
  }

  if (!recipe) {
    return null;
  }

  const imageUrl = `${import.meta.env.BASE_URL}${recipe.zdj}`;

  return (
    <div id="wynik">
      <h3>{recipe.nazwa}</h3>
      <img src={imageUrl} alt={recipe.nazwa} />
      {recipe.opis.split('<br><br>').map((fragment, index) => (
        <p key={index} className="recipe-paragraph">
          {fragment}
        </p>
      ))}
      <button
        type="button"
        className={`btn-favorite ${isFavorite ? 'saved' : ''}`}
        onClick={() => onToggleFavorite(recipe)}
      >
        {isFavorite ? '<3 Zapisano w ulubionych' : '<3 Dodaj do ulubionych'}
      </button>
    </div>
  );
}