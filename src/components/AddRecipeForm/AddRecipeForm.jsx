import React, { useState } from "react";
import RichTextEditor from "./RichTextEditor";
import useStore from "../../zustand/store";
import axios from "axios";

export default function AddRecipeForm() {
  const [instructions, setInstructions] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [ingredients, setIngredients] = useState([{ quantity: "", unit: "", name: "" },]);
  const addRecipe = useStore((state) => state.addRecipe);

  // ingredients
  const handleIngredientChange = (index, field, value) => {
    const updated = [...ingredients];
    updated[index][field] = value;
    setIngredients(updated);
  };

  const addIngredient = () => {
    setIngredients([...ingredients, { quantity: "", unit: "", name: "" }]);
  };

  const removeIngredient = () => {
    //todo still
  };

  // Form submit
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!instructions && !imageUrl)
      return alert("Please add instructions or an image");

    console.log("Submitting recipe:", { instructions, image_url: imageUrl }); 

    addRecipe({ instructions, image_url: imageUrl, ingredients });

    setInstructions("");
    setImageUrl("");
    setIngredients([{ quantity: "", unit: "", name: "" }]);
  };
  // cloudinary
  const openCloudinaryWidget = () => {
    if (!window.cloudinary) return;
    const widget = window.cloudinary.createUploadWidget(
      {
        cloudName: import.meta.env.VITE_CLOUDINARY_NAME,
        uploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET,
        sources: ["local", "url", "camera"],
      },
      (error, result) => {
        if (!error && result && result.event === "success") {
          setImageUrl(result.info.secure_url);
        }
      }
    );
    widget.open();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Ingredients</h3>
      {ingredients.map((ingredient, index) => (
        <div
          key={index}
          style={{ display: "flex", gap: "0.5rem", marginBottom: "0.5rem" }}
        >
          <input
            placeholder="Qty"
            value={ingredient.quantity}
            onChange={(e) =>
              handleIngredientChange(index, "quantity", e.target.value)
            }
          />
          <input
            placeholder="Unit"
            value={ingredient.unit}
            onChange={(e) =>
              handleIngredientChange(index, "unit", e.target.value)
            }
          />
          <input
            placeholder="Ingredient"
            value={ingredient.name}
            onChange={(e) =>
              handleIngredientChange(index, "name", e.target.value)
            }
          />
          <button type="button" onClick={() => removeIngredient(index)}> ✖ </button>
        </div>
      ))}
      <button type="button" onClick={addIngredient}>
        Add Ingredient
      </button>
      <label>
        Instructions:
        <RichTextEditor value={instructions} onChange={setInstructions} />
      </label>

      <div>
        <button type="button" onClick={openCloudinaryWidget}>
          Upload Image
        </button>
        {imageUrl && (
          <div>
            <p>Uploaded Image:</p>
            <img src={imageUrl} width={150} alt="Uploaded recipe" />
          </div>
        )}
      </div>
      {/* set to >1 right now so it doesn't show up on page load. */}
      {ingredients.length > 1 && (
        <div style={{ marginTop: "1rem" }}>
          <h4>Ingredient Preview:</h4>
          <ul>
            {ingredients.map((ingredient, index) => (
              <li key={index}>
                {ingredient.quantity && `${ingredient.quantity} `}
                {ingredient.unit && `${ingredient.unit} `}
                {ingredient.name}
              </li>
            ))}
          </ul>
        </div>
      )}
      <button type="submit">Save Recipe</button>
    </form>
  );
}
