import axios from "axios";

const createRecipeSlice = (set, get) => ({
  recipes: [],
  addRecipe: async (recipeData) => {
    try {
      const res = await axios.post("/api/recipes", recipeData);
      set((state) => ({
        rescipes: [...state.recipes, res.data],
      }));
      console.log("Recipes Added:", res.data);
    } catch (error) {
      console.error("Error adding recipe:", error);
    }
  },
});

export default createRecipeSlice;
