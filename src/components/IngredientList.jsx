
function IngredientList({ ingredients }) {
  return (
    <ul>
      {ingredients.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

export default IngredientList;
