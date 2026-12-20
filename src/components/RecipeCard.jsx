
import IngredientList from "./IngredientList";

function RecipeCard({ recipe, isFavourite, onToggleFavourite }) {
  return (
    <article className="recipe-card">
      <div className="recipe-image">
        <img src={recipe.image} alt={recipe.name} />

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
        <h2>{recipe.name}</h2>

        <p>Category: {recipe.category}</p>

        <p>Cooking time: {recipe.time} min</p>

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
