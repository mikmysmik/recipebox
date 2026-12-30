
import { Link } from "react-router-dom";
import { usePlanner } from "./context/PlannerContext";

const days = [
  { value: "Mon", label: "Monday" },
  { value: "Tue", label: "Tuesday" },
  { value: "Wed", label: "Wednesday" },
  { value: "Thu", label: "Thursday" },
  { value: "Fri", label: "Friday" },
  { value: "Sat", label: "Saturday" },
  { value: "Sun", label: "Sunday" },
];

function PlannerPage() {
  const { plan, removeFromPlan } = usePlanner();

  const shoppingList = [
    ...new Set(
      Object.values(plan).flatMap((recipes) =>
        recipes.flatMap((recipe) => recipe.ingredients)
      )
    ),
  ];

  return (
    <div className="app">
      <Link to="/">← Back to recipes</Link>

      <h1>My Weekly Planner</h1>

      {days.map((day) => (
        <section key={day.value}>
          <h2>{day.label}</h2>

          {plan[day.value].length === 0 ? (
            <p>No recipes planned.</p>
          ) : (
            <ul>
              {plan[day.value].map((recipe, index) => (
                <li key={`${recipe.id}-${index}`}>
                  {recipe.name}

                  <button
                    onClick={() =>
                      removeFromPlan(day.value, recipe.id)
                    }
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section>
        <h2>Shopping List</h2>

        {shoppingList.length === 0 ? (
          <p>Your shopping list is empty.</p>
        ) : (
          <ul>
            {shoppingList.map((ingredient, index) => (
              <li key={`${ingredient}-${index}`}>
                {ingredient}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}

export default PlannerPage;
