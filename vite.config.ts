import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { headOf, headTags, tagsHtml } from "./src/lib/head";

// index.html carries the home page's head, written from lib/routes.ts so the words live once. The markers let
// scripts/prerender.mjs swap in each other page's head. A path the host answers with this file (an unknown one)
// gets the home head until Shell replaces it.
const HEAD_START = "<!--head-->";
const HEAD_END = "<!--/head-->";
const homeHead = (): Plugin => ({
  name: "home-head",
  transformIndexHtml: (html) =>
    html.replace(HEAD_START, `${HEAD_START}\n    ${tagsHtml(headTags(headOf("/", ["/"])))}\n    ${HEAD_END}`),
});

export default defineConfig({
  plugins: [react(), homeHead()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
