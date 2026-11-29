import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { AppRoutes } from "./App";
import { ROUTED } from "./pages";
import { fileOf, headOf, headTags, sitemap, tagsHtml } from "./lib/head";

/** Server entry for the prerender (scripts/prerender.mjs): the build renders each page to HTML. Measure, Chat and Consent are client-only, so this is the first client render. */
export const paths: readonly string[] = ROUTED;

export const render = (path: string) => ({
  body: renderToString(
    <StaticRouter location={path}>
      <AppRoutes />
    </StaticRouter>,
  ),
  head: tagsHtml(headTags(headOf(path, ROUTED))),
  file: fileOf(path),
});

export const sitemapXml = () => sitemap(ROUTED);
