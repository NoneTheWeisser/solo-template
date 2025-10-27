import React from "react";
import AddRecipeForm from "../AddRecipeForm/AddRecipeForm";
import CloudifyUploadForm from "../CloudinaryForm/CloudifyUploadForm";
import TestRecipeList from "../TestRecipePage/TestRecipeList"

export default function TestRecipePage() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Recipe Form Spike</h1>
      <h3>Testing RichTextEditor and Cloudinary upload together:</h3>
      <p>Important note for later... npm install html-react-parser and then import parse from "html-react-parser";
       - This will allow for placing html and also help secure against little bobby tables. </p>
      <AddRecipeForm />
      <CloudifyUploadForm />
      <TestRecipeList />
    </div>
  );
}
