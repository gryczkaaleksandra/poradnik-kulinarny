import { useState } from 'react';
import { zbiorPrzepisow } from './data/recipes';
import { Header } from './components/Header';
import { RecipeForm } from './components/RecipeForm';
import { RecipeResult } from './components/RecipeResult';
import { FavoritesSection } from './components/FavoritesSection';
import { AboutSection } from './components/AboutSection';
import { Footer } from './components/Footer';

export function App() {
  const [foundRecipe, setFoundRecipe] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [favorites, setFavorites] = useState([]);

  const handleSearch = ({ posilek, smak, kuchnia }) => {
    const match = zbiorPrzepisow.find(
      (przepis) =>
        przepis.posilek === posilek &&
        przepis.smak === smak &&
        przepis.kuchnia === kuchnia
    );

    if (match) {
      setFoundRecipe(match);
      setNotFound(false);
    } else {
      setFoundRecipe(null);
      setNotFound(true);
    }
  };

  const handleRandom = () => {
    const randomIndex = Math.floor(Math.random() * zbiorPrzepisow.length);
    setFoundRecipe(zbiorPrzepisow[randomIndex]);
    setNotFound(false);
  };

  const handleToggleFavorite = (recipe) => {
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === recipe.id);
      if (exists) {
        return prev.filter((item) => item.id !== recipe.id);
      }
      return [...prev, recipe];
    });
  };

  const handleRemoveFavorite = (id) => {
    setFavorites((prev) => prev.filter((item) => item.id !== id));
  };

  const isCurrentFavorite = foundRecipe
    ? favorites.some((item) => item.id === foundRecipe.id)
    : false;

  return (
    <>
      <Header favoritesCount={favorites.length} />

      <main>
        <section id="wyszukiwarka-przepisow">
          <h2>Pomysł na Twój posiłek!</h2>
          <RecipeForm onSearch={handleSearch} onRandom={handleRandom} />
          <RecipeResult
            recipe={foundRecipe}
            notFound={notFound}
            isFavorite={isCurrentFavorite}
            onToggleFavorite={handleToggleFavorite}
          />
        </section>

        <FavoritesSection
          favorites={favorites}
          onSelectRecipe={(recipe) => {
            setFoundRecipe(recipe);
            setNotFound(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onRemoveFavorite={handleRemoveFavorite}
        />

        <AboutSection
          title="O projekcie"
          description="Strona pomagająca w wyborze codziennych posiłków na podstawie preferowanego smaku, rodzaju kuchni oraz pory dnia."
        />
      </main>

      <Footer author="Aleksandra Gryczka" />
    </>
  );
}

export default App;