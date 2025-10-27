import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Cloudinary } from "@cloudinary/url-gen";

import useStore from "../../zustand/store";
import Nav from "../Nav/Nav";
import HomePage from "../HomePage/HomePage";
import LoginPage from "../LoginPage/LoginPage";
import RegisterPage from "../RegisterPage/RegisterPage";
import TestRecipePage from "../TestRecipePage/TestRecipePage";

function App() {
  const user = useStore((state) => state.user);
  const fetchUser = useStore((state) => state.fetchUser);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  return (
    <>
      <header>
        <h1>Prep & Preserve Spike</h1>
        <Nav />
      </header>
      <main>
        <Routes>
          <Route
            path="/"
            element={
              user.id ? (
                <HomePage /> // Render HomePage for authenticated user.
              ) : (
                <Navigate to="/login" replace /> // Redirect unauthenticated user.
              )
            }
          />
          <Route path="/test" element={<TestRecipePage />} />
          <Route
            path="/login"
            element={
              user.id ? (
                <Navigate to="/" replace /> // Redirect authenticated user.
              ) : (
                <LoginPage /> // Render LoginPage for unauthenticated user.
              )
            }
          />
          <Route
            path="/registration"
            element={
              user.id ? (
                <Navigate to="/" replace /> // Redirect authenticated user.
              ) : (
                <RegisterPage /> // Render RegisterPage for unauthenticated user.
              )
            }
          />
          <Route
            path="/test"
            element={
              user.id ? (
                <Navigate to="/list" replace /> // Redirect authenticated user.
              ) : (
                <RegisterPage /> // Render RegisterPage for unauthenticated user.
              )
            }
          />
          <Route
            path="/about"
            element={
              <>
                <h2>About Prep & Preserve</h2>
                <p style={{ width: "50%" }}>
                  This app is named Prep & Preserve for a few reasons. First,
                  I'm a fan of alliteration, but the name also reflects the way
                  I like to cook. “Prep” comes from the culinary term <em>mise en
                  place</em>, a French phrase meaning “everything in its place,”
                  which refers to gathering, preparing, and organizing all your
                  ingredients and tools before you start cooking. “Preserve”
                  speaks to the other core purpose of the app: storing and
                  keeping the recipes you love so they're always at hand when
                  you want to make them again.
                </p>
              </>
            }
          />
          <Route path="*" element={<h2>404 Page</h2>} />
        </Routes>
      </main>
      <footer>
        <p>Copyright © {new Date().getFullYear()}</p>
      </footer>
    </>
  );
}

export default App;
