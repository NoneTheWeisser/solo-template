import react from "react";
import { useEffect } from "react";
import useStore from "../../zustand/store";
// npm install html-react-parser
import parse from "html-react-parser";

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
            {recipe.image_url && (
              <div>
                <img src={recipe.image_url} width={100} alt="Recipe" />
              </div>
            )}
            <div>{parse(recipe.instructions)}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}

// dangerouslySetInnerHTML
// <li key={recipe.id}>
//   {recipe.image_url && (
//     <div>
//       <img src={recipe.image_url} width={100} alt="Recipe" />
//     </div>
//   )}
//   <div dangerouslySetInnerHTML={{ __html: recipe.instructions }} />
// </li>
