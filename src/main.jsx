import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import { Route, Switch, Redirect } from "wouter";
import SITE from "./content.js";
import Home from "./pages/Home.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import PostPage from "./pages/PostPage.jsx";
import POSTS from "./posts.js";
import "./index.css";
import "./look.css";

document.title = SITE.title;
document.querySelector('meta[name="description"]')?.setAttribute("content", SITE.description || "");

function App() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={AboutPage} />
      {POSTS.map((post) => (
        <Route key={post.slug} path={"/" + post.slug}>
          <PostPage post={post} />
        </Route>
      ))}
      <Route>
        <Redirect to="/" replace />
      </Route>
    </Switch>
  );
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* people who ask their device for less motion get fades without the slides */}
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>
);
