
import IngredientList from "./IngredientList";

function RecipeCard({ recipe }) {
  return (
    <article className="recipe-card">
      <img
        src={recipe.image}
        alt={recipe.name}
      />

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
