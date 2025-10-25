import React from "react";
import AddRecipeForm from "../AddRecipeForm/AddRecipeForm";
import CloudifyUploadForm from "../CloudinaryForm/CloudifyUploadForm";

export default function TestRecipePage() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Recipe Form Spike</h1>
      <p>Testing RichTextEditor + Cloudinary upload together</p>
      <AddRecipeForm />
      <CloudifyUploadForm />
    </div>
  );
}
