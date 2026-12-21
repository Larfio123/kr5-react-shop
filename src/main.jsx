import { createRoot } from "react-dom/client";
import { BrowserRouter, HashRouter } from "react-router-dom";
import App from "./App";
import "./fonts.css";
import "./index.css";
import "./App.css";

// Статический GitHub Pages получает только часть URL перед решёткой.
const Router = import.meta.env.PROD ? HashRouter : BrowserRouter;
createRoot(document.getElementById("root")).render(
  <Router>
    <App />
  </Router>,
);
