import { useState } from 'react';
import { Navigation } from './Navigation';

export function Header({ favoritesCount }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header>
      <div className="logo">🍳 Kulinarny Asystent</div>
      <button
        id="hamburger-btn"
        className="hamburger"
        onClick={toggleMenu}
        aria-label="Otwórz menu"
      >
        {isMenuOpen ? '✕' : '☰'}
      </button>
      <Navigation
        isMenuOpen={isMenuOpen}
        onCloseMenu={closeMenu}
        favoritesCount={favoritesCount}
      />
    </header>
  );
}