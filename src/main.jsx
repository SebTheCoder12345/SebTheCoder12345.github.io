import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Route, Switch, Redirect } from "wouter";
import SITE from "./content.js";
import Home from "./pages/Home.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import "./index.css";

document.title = SITE.title;
document.querySelector('meta[name="description"]')?.setAttribute("content", SITE.description || "");

function App() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={AboutPage} />
      <Route>
        <Redirect to="/" replace />
      </Route>
    </Switch>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);
