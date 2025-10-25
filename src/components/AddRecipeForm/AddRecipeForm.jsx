import React, { useState } from "react";
import RichTextEditor from "./RichTextEditor";

export default function AddRecipeForm() {
  const [instructions, setInstructions] = useState("");
  const [imageUrl, setImageUrl] = useState(null);

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log({ instructions, imageUrl });
  };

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

      <button type="submit">Save Recipe</button>
    </form>
  );
}
