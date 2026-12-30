import { Link } from "react-router-dom";

function Header({ onRandomRecipe, onToggleMusic, isPlaying }) {
  return (
    <header className="site-header">
      <a href="#" className="logo">
        <img
          src="/images/hero/decorations/logo-leaves.png"
          alt=""
          className="logo-icon"
        />
        <span className="logo-text">RecipeBox</span>
      </a>

      <div className="header-actions">
        <Link to="/planner" className="planner-btn">
          Weekly Planner
        </Link>

        <button
          className="surprise-btn"
          onClick={onRandomRecipe}
        >
          ✦ Surprise me!
        </button>

        <button
          className="music-btn"
          onClick={onToggleMusic}
          disabled
          aria-label="Play cat chefs song"
        >
          ▶
        </button>
      </div>
    </header>
  );
}

export default Header;
