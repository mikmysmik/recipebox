
import { createContext, useContext, useEffect, useState } from "react";

const PlannerContext = createContext(null);

const initialPlan = {
  Mon: [],
  Tue: [],
  Wed: [],
  Thu: [],
  Fri: [],
  Sat: [],
  Sun: [],
};

export function PlannerProvider({ children }) {
  const [favourites, setFavourites] = useState(() => {
    try {
      const saved = localStorage.getItem("recipebox-favourites");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [plan, setPlan] = useState(() => {
    try {
      const saved = localStorage.getItem("recipebox-plan");

      if (!saved) return initialPlan;

      return {
        ...initialPlan,
        ...JSON.parse(saved),
      };
    } catch {
      return initialPlan;
    }
  });

  // Save favourites
  useEffect(() => {
    localStorage.setItem(
      "recipebox-favourites",
      JSON.stringify(favourites)
    );
  }, [favourites]);

  // Save weekly plan
  useEffect(() => {
    localStorage.setItem(
      "recipebox-plan",
      JSON.stringify(plan)
    );
  }, [plan]);

  // Toggle favourite recipe
  const toggleFavourite = (id) => {
    setFavourites((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  };

  // Add recipe to a day
  const addToPlan = (day, recipe) => {
    setPlan((prev) => ({
      ...prev,
      [day]: [
        ...prev[day],
        {
          id: recipe.id,
          name: recipe.name,
          ingredients: recipe.ingredients,
        },
      ],
    }));
  };

  // Remove recipe from a day
  const removeFromPlan = (day, recipeId) => {
    setPlan((prev) => ({
      ...prev,
      [day]: prev[day].filter(
        (recipe) => recipe.id !== recipeId
      ),
    }));
  };

  return (
    <PlannerContext.Provider
      value={{
        favourites,
        toggleFavourite,
        plan,
        addToPlan,
        removeFromPlan,
      }}
    >
      {children}
    </PlannerContext.Provider>
  );
}

export function usePlanner() {
  const context = useContext(PlannerContext);

  if (!context) {
    throw new Error(
      "usePlanner must be used inside PlannerProvider"
    );
  }

  return context;
}
