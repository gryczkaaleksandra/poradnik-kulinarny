import { useState } from 'react';

export function RecipeForm({ onSearch, onRandom }) {
  const [posilek, setPosilek] = useState('sniadanie');
  const [smak, setSmak] = useState('slony');
  const [kuchnia, setKuchnia] = useState('polska');

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch({ posilek, smak, kuchnia });
  };

  return (
    <form id="form-pytania" onSubmit={handleSubmit}>
      <label htmlFor="posilek">Jaki posiłek planujesz zjeść?</label>
      <select
        id="posilek"
        value={posilek}
        onChange={(e) => setPosilek(e.target.value)}
      >
        <option value="sniadanie">Śniadanie</option>
        <option value="obiad">Obiad</option>
        <option value="kolacja">Kolacja</option>
      </select>

      <label htmlFor="smak">Na jaki smak posiłku masz ochotę?</label>
      <select
        id="smak"
        value={smak}
        onChange={(e) => setSmak(e.target.value)}
      >
        <option value="slony">Słony</option>
        <option value="slodki">Słodki</option>
        <option value="ostry">Ostry</option>
      </select>

      <label htmlFor="kuchnia">Jaką kuchnię lubisz?</label>
      <select
        id="kuchnia"
        value={kuchnia}
        onChange={(e) => setKuchnia(e.target.value)}
      >
        <option value="polska">Polska</option>
        <option value="wloska">Włoska</option>
        <option value="chinska">Chińska</option>
        <option value="amerykanska">Amerykańska</option>
      </select>

      <div className="form-buttons">
        <button type="submit">Szukaj przepisu</button>
        <button type="button" className="btn-random" onClick={onRandom}>
          🎲 Losuj posiłek
        </button>
      </div>
    </form>
  );
}