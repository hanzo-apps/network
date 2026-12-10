# hanzo.network

The site for Hanzo Network. Its headline is "Co-create and co-own superintelligence." Sixteen pages, listed once in `src/lib/routes.ts`: Deploy, Provide and Build first; the network, its research and governance behind them. An unknown path is this site's own 404 page.

Live: https://hanzo.network. Every status on the site is Live, In progress or Designed. Proof of AI is designed, not live: see `docs/proof-of-ai.md`. `LLM.md` has the structure, the shared pieces and the honesty rule.

## Run

```bash
pnpm install
pnpm dev          # Vite dev server
pnpm build        # production build to dist/
pnpm typecheck && pnpm lint && pnpm test
pnpm exec playwright test --grep-invert @network   # e2e on the production build
pnpm links        # live-internet link check, every page (on demand; CI does not run it)
```

## Publish

Merging to `main` publishes: GitHub runs the checks, then the Sites plane serves `dist/` at hanzo.network. See `LLM.md` for the serving chain, and what is not yet proved.

## Style

- **Tokens:** colour, radius, type scale and spacing come from `@hanzo/tokens`; Tailwind reads them in `src/styles/index.css`. Do not restate a value the package already has.
- **Font:** Zen and Zen Mono from `@hanzo/font`, imported in `src/main.tsx` so Vite ships the files.
- **Logo:** the block-H mark from `@hanzo/logo`.
- **Colour:** pure monochrome, no accent. Dark is true black; cards are glass (`.glass`, `src/components/ui/card.tsx`).
- **Type:** eyebrows and small tags are Zen Mono, uppercase, letter-spaced (`Label` and `Eyebrow` in `src/components/ui/section.tsx`).
- **Motion:** `motion` (motion/react). Everything stills under `prefers-reduced-motion`; the hero art is still and never follows the pointer.
- **Accessibility:** WCAG 2.2 AA, checked with axe in `e2e/`.
