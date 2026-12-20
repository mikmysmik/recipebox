
function Header({ onToggleFavourites, showFavouritesOnly }) {
  return (
    <header className="site-header">
      <a href="#" className="logo">
        <img src="/images/hero/decorations/logo-leaves.png" alt="" className="logo-icon" />
        <span>RecipeBox</span>
      </a>

      <nav className="main-nav">
        <a href="#recipes">Recipes</a>
        <a href="#categories">Categories</a>
        <a href="#about">About</a>
      </nav>

      <div className="header-actions">
        <a href="#recipe-search" aria-label="Search recipes">
          <span className="search-icon">⌕</span>
        </a>

        <button
          className={`header-favourite ${
            showFavouritesOnly ? "active" : ""
          }`}
          onClick={onToggleFavourites}
          aria-label="Show favourites"
          aria-pressed={showFavouritesOnly}
        >
          {showFavouritesOnly ? "♥" : "♡"}
        </button>
      </div>
    </header>
  );
}

export default Header;
