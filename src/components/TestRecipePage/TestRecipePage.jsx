import React from "react";
import AddRecipeForm from "../AddRecipeForm/AddRecipeForm";
import CloudUploadForm from "../CloudinaryForm/CloudUploadForm";
import TestRecipeList from "../TestRecipePage/TestRecipeList"

export default function TestRecipePage() {
  return (
    <div style={{ padding: "2rem" }}>
      <h1>Recipe Form Spike</h1>
      <p>Testing <strong>Quill</strong> <em>(RichTextEditor)</em> and <strong>Cloudinary</strong> <em>(image upload)</em> together:</p>
      {/* <p>Note... npm install html-react-parser and then import parse from "html-react-parser";
       - This will allow for placing html and also help secure against little bobby tables. </p> */}
      <p>Next testing how ingredients will look.</p>
      <AddRecipeForm />
      <CloudUploadForm />
      <TestRecipeList />
    </div>
  );
}
