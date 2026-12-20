import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import RecipeCard from "./components/RecipeCard";
import recipes from "./data/recipes";
import "./App.css";

const categories = [
  "All",
  ...new Set(recipes.map((recipe) => recipe.category))
];

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [favourites, setFavourites] = useState([]);
  const [showFavouritesOnly, setShowFavouritesOnly] = useState(false);

  const toggleFavourite = (id) => {
    setFavourites((prevFavourites) =>
      prevFavourites.includes(id)
        ? prevFavourites.filter((f) => f !== id)
        : [...prevFavourites, id]
    );
  };

  const visibleRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || recipe.category === category;

    const matchesFavourites =
      !showFavouritesOnly || favourites.includes(recipe.id);

    return matchesSearch && matchesCategory && matchesFavourites;
  });

  return (
  <div className="app">

      <Header
        onToggleFavourites={() =>
          setShowFavouritesOnly((prev) => !prev)
        }
        showFavouritesOnly={showFavouritesOnly}
      />

      <Hero search={search} setSearch={setSearch} />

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
          onClick={() => setShowFavouritesOnly((prev) => !prev)}
          aria-pressed={showFavouritesOnly}
        >
          ♥ Show favourites only
        </button>
      </section>

      <main className="recipe-grid">
        {visibleRecipes.length > 0 ? (
          visibleRecipes.map((recipe) => (
            <RecipeCard
              key={recipe.id}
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
    </div>
  );
}

export default App;
