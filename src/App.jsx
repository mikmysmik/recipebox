import { useState, useRef, useEffect, useCallback } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import Header from "./components/Header";
import Hero from "./components/Hero";
import RecipeCard from "./components/RecipeCard";
import recipesData from "./data/recipes";
import RecipePage from "./RecipePage";

import "./App.css";

// Convert TheMealDB data into our RecipeBox format
function formatMeal(meal) {
  const ingredients = [];

  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`]?.trim();
    const measure = meal[`strMeasure${i}`]?.trim();

    if (ingredient) {
      ingredients.push(
        `${measure || ""} ${ingredient}`.trim()
      );
    }
  }

  return {
    id: meal.idMeal,
    name: meal.strMeal,
    image: meal.strMealThumb,
    category: meal.strCategory,
    ingredients,
    time: null,
    veg: false,
  };
}

function App() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [submittedSearch, setSubmittedSearch] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [category, setCategory] = useState("All");
  const [myCategory, setMyCategory] = useState("All");
  const [favourites, setFavourites] = useState([]);
  const [showFavouritesOnly, setShowFavouritesOnly] = useState(false);

  const audioRef = useRef(null);
  const resultsRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  // Fetch recipes from TheMealDB
  const searchRecipes = useCallback(async (query) => {
    if (!query.trim()) return;

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query)}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch recipes");
      }

      const data = await response.json();

      const formattedRecipes = (data.meals || []).map(formatMeal);

      setRecipes(formattedRecipes);
      setCategory("All");
    } catch (error) {
      console.error(error);
      setError(
        "Could not load recipes. Please check your connection and try again."
      );
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Load default recipes when the app opens
  useEffect(() => {
    setSearch("paneer");
    searchRecipes("paneer");
  }, [searchRecipes]);

  useEffect(() => {
    if (!loading && submittedSearch) {
      resultsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  }, [loading, submittedSearch]);

  const handleSearch = () => {
    setSubmittedSearch(search.trim());
    setShowFavouritesOnly(false);
    searchRecipes(search);
  };

  
  const handleRandomRecipe = async () => {
    setShowFavouritesOnly(false);
    setMyCategory("All");
    setCategory("All");

    // 50% chance: choose from My Recipes
    if (Math.random() < 0.5) {
      const randomIndex = Math.floor(
        Math.random() * recipesData.length
      );

      const randomRecipe = recipesData[randomIndex];

      setSearch(randomRecipe.name);
      setSubmittedSearch(randomRecipe.name);
      searchRecipes(randomRecipe.name);

      return;
    }

    // 50% chance: choose from TheMealDB
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        "https://www.themealdb.com/api/json/v1/1/random.php"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch random recipe");
      }

      const data = await response.json();
      const randomRecipe = data.meals?.[0];

      if (!randomRecipe) {
        throw new Error("No recipe found");
      }

      navigate(`/recipe/${randomRecipe.idMeal}`);

    } catch (error) {
      console.error(error);
      setError(
        "Could not load a surprise recipe. Please try again!"
      );
      navigate("/");
    } finally {
      setLoading(false);
    }
  };


  const handleToggleMusic = async () => {
    if (!audioRef.current?.src) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      try {
        await audioRef.current.play();
        setIsPlaying(true);
      } catch (error) {
        console.error(error);
      }
    }
  };

  const toggleFavourite = (id) => {
    setFavourites((prevFavourites) =>
      prevFavourites.includes(id)
        ? prevFavourites.filter((f) => f !== id)
        : [...prevFavourites, id]
    );
  };

  const categories = [
    "All",
    ...new Set(recipes.map((recipe) => recipe.category)),
  ];

  const myCategories = [
    "All",
    ...new Set(recipesData.map((recipe) => recipe.category)),
  ];

  const myVisibleRecipes = recipesData.filter((recipe) => {
    const query = submittedSearch.toLowerCase();

    const matchesSearch =
      !query ||
      recipe.name.toLowerCase().includes(query) ||
      recipe.ingredients.some((ingredient) =>
        ingredient.toLowerCase().includes(query)
      );

    const matchesCategory =
      myCategory === "All" ||
      recipe.category === myCategory;

    const matchesFavourites =
      !showFavouritesOnly ||
      favourites.includes(recipe.id);

    return (
      matchesSearch &&
      matchesCategory &&
      matchesFavourites
    );
  });

  const visibleRecipes = recipes.filter((recipe) => {
    const matchesCategory =
      category === "All" || recipe.category === category;

    const matchesFavourites =
      !showFavouritesOnly || favourites.includes(recipe.id);

    return matchesCategory && matchesFavourites;
  });

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="app">
            <Header
              onRandomRecipe={handleRandomRecipe}
              onToggleMusic={handleToggleMusic}
              isPlaying={isPlaying}
            />

            <audio
              ref={audioRef}
              loop
              onEnded={() => setIsPlaying(false)}
            />

            <Hero
              search={search}
              setSearch={setSearch}
              onSearch={handleSearch}
            />

            <section className="recipe-controls">
              <div className="category-buttons">
                {categories.map((item) => (
                  <button
                    key={item}
                    className={category === item ? "active" : ""}
                    onClick={() => setCategory(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <button
                className={`favourites-toggle ${
                  showFavouritesOnly ? "active" : ""
                }`}
                onClick={() =>
                  setShowFavouritesOnly((prev) => !prev)
                }
                aria-pressed={showFavouritesOnly}
              >
                ♥ Show favourites only
              </button>
            </section>

            
            {/* My Recipes */}
            <div ref={resultsRef} className="search-results">
              {myVisibleRecipes.length > 0 && (
                <section className="my-recipes-section">
                  <div className="section-heading">
                    <h2>My Recipes</h2>
                    <p>Your personal recipe collection</p>

                    <div className="category-buttons">
                      {myCategories.map((item) => (
                        <button
                          key={item}
                          className={myCategory === item ? "active" : ""}
                          onClick={() => setMyCategory(item)}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  
                  <main className="recipe-grid">
                    {myVisibleRecipes.map((recipe) => (
                      <RecipeCard
                        key={`local-${recipe.id}`}
                        recipe={recipe}
                        isFavourite={favourites.includes(recipe.id)}
                        onToggleFavourite={toggleFavourite}
                      />
                    ))}
                  </main>

                </section>
              )}

              {/* Explore Recipes */}
              {(loading || error || visibleRecipes.length > 0) && (
                <section className="explore-section">
                  <div className="section-heading">
                    <h2>Explore Recipes</h2>
                    <p>Discover dishes from around the world</p>
                  </div>

                  <main className="recipe-grid">
                    {loading ? (
                      <p>Loading recipes...</p>
                    ) : error ? (
                      <div className="no-recipes">
                        <h2>Oops!</h2>
                        <p>{error}</p>
                      </div>
                    ) : visibleRecipes.length > 0 ? (
                      visibleRecipes.map((recipe) => (
                        <RecipeCard
                          key={`api-${recipe.id}`}
                          recipe={recipe}
                          isFavourite={favourites.includes(recipe.id)}
                          onToggleFavourite={toggleFavourite}
                        />
                      ))
                    ) : (
                      <div className="no-recipes">
                        <h2>No recipes found</h2>
                        <p>Try changing your search or filters.</p>
                      </div>
                    )}
                  </main>
                </section>
              )}

              {/* Global empty state */}
              {!loading &&
                !error &&
                myVisibleRecipes.length === 0 &&
                visibleRecipes.length === 0 && (
                  <div className="no-recipes">
                    <h2>No recipes found</h2>
                    <p>Try another search.</p>
                  </div>
              )}
            </div>

          </div>
        }
      />

      <Route
        path="/recipe/:id"
        element={<RecipePage />}
      />
    </Routes>
  );
}

export default App;
