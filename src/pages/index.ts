import type { ComponentType } from "react";
import Build from "./Build";
import Deploy from "./Deploy";
import Economics from "./Economics";
import Ecosystem from "./Ecosystem";
import Governance from "./Governance";
import Home from "./Home";
import Inference from "./Inference";
import Marketplace from "./Marketplace";
import NetworkPage from "./Network";
import Pricing from "./Pricing";
import ProofOfAI from "./ProofOfAI";
import Providers from "./Providers";
import ProvidersJoin from "./ProvidersJoin";
import Research from "./Research";
import Roadmap from "./Roadmap";
import Security from "./Security";

/**
 * The pages that exist: path (from lib/routes.ts) to component. Adding a page is
 * one line here, once its entry is in PAGES. A PAGES entry with no line here has
 * no route, no sitemap entry, no prerendered file and no link: it does not exist.
 */
export const COMPONENTS: Record<string, ComponentType> = {
  "/": Home,
  "/deploy": Deploy,
  "/inference": Inference,
  "/providers": Providers,
  "/providers/join": ProvidersJoin,
  "/marketplace": Marketplace,
  "/pricing": Pricing,
  "/network": NetworkPage,
  "/proof-of-ai": ProofOfAI,
  "/security": Security,
  "/economics": Economics,
  "/build": Build,
  "/ecosystem": Ecosystem,
  "/governance": Governance,
  "/research": Research,
  "/roadmap": Roadmap,
};

/** The paths that have a component: the router, the sitemap and the prerender all read this. */
export const ROUTED: readonly string[] = Object.keys(COMPONENTS);
