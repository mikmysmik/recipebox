import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function getIngredients(meal) {
  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim();

    if (ingredient) {
      ingredients.push({
        name: ingredient,
        measure: measure || "",
      });
    }
  }

  return ingredients;
}

function RecipePage() {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch recipe");
        }

        const data = await response.json();

        if (!data.meals) {
          setError("Recipe not found.");
          setRecipe(null);
          return;
        }

        setRecipe(data.meals[0]);
      } catch (error) {
        setError("Something went wrong. Please try again.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipe();
  }, [id]);

  if (loading) {
    return <div className="app">Loading recipe...</div>;
  }

  if (error) {
    return (
      <div className="app">
        <h2>{error}</h2>
        <Link to="/">Back to recipes</Link>
      </div>
    );
  }

  const ingredients = getIngredients(recipe);

  return (
    <div className="app recipe-page">
      <Link to="/">← Back to recipes</Link>

      <h1>{recipe.strMeal}</h1>

      <img
        src={recipe.strMealThumb}
        alt={recipe.strMeal}
        className="recipe-detail-image"
      />

      <p>
        Category: {recipe.strCategory}
      </p>

      <p>
        Cuisine: {recipe.strArea}
      </p>

      <section>
        <h2>Ingredients</h2>

        <ul>
          {ingredients.map((ingredient, index) => (
            <li key={index}>
              {ingredient.measure} {ingredient.name}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2>Instructions</h2>
        <p className="recipe-instructions">
          {recipe.strInstructions}
        </p>
      </section>
    </div>
  );
}

export default RecipePage;
