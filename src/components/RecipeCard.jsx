import { Link } from "react-router-dom";
import IngredientList from "./IngredientList";

function RecipeCard({ recipe, isFavourite, onToggleFavourite }) {
  return (
    <article className="recipe-card">
      <div className="recipe-image">
        <Link to={`/recipe/${recipe.id}`}>
          <img src={recipe.image} alt={recipe.name} />
        </Link>

        <button
          className={`favourite-button ${
            isFavourite ? "selected" : ""
          }`}
          onClick={() => onToggleFavourite(recipe.id)}
          aria-label={
            isFavourite
              ? "Remove from favourites"
              : "Add to favourites"
          }
          aria-pressed={isFavourite}
        >
          {isFavourite ? "♥" : "♡"}
        </button>
      </div>

      <div className="recipe-info">
        <Link
          to={`/recipe/${recipe.id}`}
          className="recipe-title-link"
        >
          <h2>{recipe.name}</h2>
        </Link>

        <p>Category: {recipe.category}</p>

        {recipe.time && (
          <p>Cooking time: {recipe.time} min</p>
        )}

        {recipe.veg && (
          <span className="veg-badge">Veg</span>
        )}

        <h3>Ingredients:</h3>

        <IngredientList ingredients={recipe.ingredients} />
      </div>
    </article>
  );
}

export default RecipeCard;
