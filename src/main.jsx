import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
// import "./index.css";
import App from "./App.jsx";
import QuizApp from "./components/views/home.jsx";
import Quiz from "./components/views/quiz.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */}
    <Quiz />
  </StrictMode>
);
