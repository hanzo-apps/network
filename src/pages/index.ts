import type { ComponentType } from "react";
import Build from "./Build";
import Economics from "./Economics";
import Ecosystem from "./Ecosystem";
import Home from "./Home";
import Pricing from "./Pricing";

/**
 * The pages that exist: path (from lib/routes.ts) to component. Adding a page is
 * one line here, once its entry is in PAGES. A PAGES entry with no line here has
 * no route, no sitemap entry, no prerendered file and no link: it does not exist.
 */
export const COMPONENTS: Record<string, ComponentType> = {
  "/": Home,
  "/build": Build,
  "/economics": Economics,
  "/ecosystem": Ecosystem,
  "/pricing": Pricing,
};

/** The paths that have a component: the router, the sitemap and the prerender all read this. */
export const ROUTED: readonly string[] = Object.keys(COMPONENTS);
