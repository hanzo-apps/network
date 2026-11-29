import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { normalize } from "./lib/head";
import "@hanzo/font/css";
import "./styles/index.css";

const root = document.getElementById("root")!;
const app = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// The build prerenders each page into its own file and marks <html> with that page's path (public/prerender.js hides
// the document when it is not the address). The SPA fallback serves index.html, the home page's markup, for redirect
// paths and unknown paths: that must not hydrate, so it is cleared and the app renders fresh.
const html = document.documentElement;
if (html.dataset.path === normalize(location.pathname)) ReactDOM.hydrateRoot(root, app);
else {
  root.replaceChildren();
  ReactDOM.createRoot(root).render(app);
}
html.hidden = false;
