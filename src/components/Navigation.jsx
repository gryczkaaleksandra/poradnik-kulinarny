export function Navigation({ isMenuOpen, onCloseMenu, favoritesCount }) {
  return (
    <nav id="nav-menu" className={isMenuOpen ? 'active' : ''}>
      <ul>
        <li>
          <a href="#wyszukiwarka-przepisow" onClick={onCloseMenu}>
            Wyszukiwarka
          </a>
        </li>
        <li>
          <a href="#ulubione-przepisy" onClick={onCloseMenu}>
            Ulubione ({favoritesCount})
          </a>
        </li>
        <li>
          <a href="#o-projekcie" onClick={onCloseMenu}>
            O projekcie
          </a>
        </li>
      </ul>
    </nav>
  );
}