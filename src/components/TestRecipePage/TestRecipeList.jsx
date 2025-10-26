import react from "react";
import { useEffect } from "react";
import useStore from "../../zustand/store";

export default function RecipeList() {
  const recipes = useStore((state) => state.recipes);
  const fetchRecipes = useStore((state) => state.fetchRecipes);

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes]);

  return (
    <div>
      <h2>Recipe List</h2>
      <ul>
        {recipes.map((recipe) => (
          <li key={recipe.id}>
            {recipe.instructions ? (
              <span>{recipe.instructions}</span>
            ) : (
              <em>No instructions provided</em>
            )}
            {recipe.image_url && (
              <div>
                <img src={recipe.image_url} width={100} alt="Recipe" />
              </div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
