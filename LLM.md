# hanzo.network

The site for Hanzo Network (hanzo.network): the open-compute portal. Deploy, Provide, Build first; the network, its research and governance behind them. Sixteen pages, listed once in `src/lib/routes.ts` and wired in `src/pages/index.ts`: `/`, `/deploy`, `/inference`, `/providers`, `/providers/join`, `/marketplace`, `/pricing`, `/network`, `/proof-of-ai`, `/security`, `/economics`, `/build`, `/ecosystem`, `/governance`, `/research`, `/roadmap`. An unknown path is a real 404 page. The header (`lib/menu.ts`) groups them as Compute, Network, Developers, Ecosystem, Resources, with a permanent Foundation link (zoo.ngo; it claims nothing about Zoo and Hanzo) and an outlined Console action (platform.hanzo.ai).

## Stack

- React 18 + TypeScript (strict, no unused locals or parameters; typechecked with the native compiler `tsgo`), Vite 5 (SWC), React Router v7 (imported from `react-router`)
- Every dependency in `package.json` is pinned to an exact version; the lockfile resolves the same one
- One override, in `pnpm-workspace.yaml`: `vitest>tinypool` is held at 2.1.2 for two security advisories vitest 3 cannot reach by its own range; the reason and when to remove it are written beside it
- Tailwind CSS 4 reading `@hanzo/tokens`; Zen and Zen Mono from `@hanzo/font` (imported in `src/main.tsx`); the mark from `@hanzo/logo`
- `motion` for animation; pure monochrome, no accent colour

## Structure

```
src/
  App.tsx                    every page in pages/index.ts inside Shell (case-sensitive), LEGACY from routes.ts, `*` is NotFound
  pages/Home.tsx             `/`         hero (Deploy / Provide / Build) + live telemetry (mainnet and testnet block height, models served, each with its read time), Three ways in, how it fits (hanzod, chain, Proof of AI Designed), ecosystem strip, research, closing with one quiet genesis link

  App.tsx                    the router: every page in `pages/index.ts` inside Shell (nav, footer, head), the LEGACY paths, `*` renders NotFound; Chat and Consent mount client-only
  main.tsx                   hydrates the prerendered page when <html data-path> equals the address, otherwise clears the root and renders fresh
  entry-server.tsx           the prerender's server entry: render(path) -> body, head tags, file name; sitemapXml()
  pages/index.ts             COMPONENTS: path (from lib/routes.ts) -> page component; ROUTED is its keys. One line adds a page; a PAGES entry with no line here has no route, no sitemap entry and no link
  pages/NotFound.tsx         `*`         "Page not found", links to Home and the pages that exist; noindex
  pages/Home.tsx             `/`         hero + live telemetry, solutions, the six-part loop (lib/pillars.ts), how Proof of AI checks, gated phases, token, sources, closing
  pages/Build.tsx            `/build`     connect an agent, network details (with the native currency), the validator status (the current release refuses `hanzo chain up`), a first call, what builders can earn
  pages/Economics.tsx        `/economics` the 2T cap, halving eras (a bar list under 640px), fee burn, a Designed market section, rules, an illustrative calculator
  pages/Ecosystem.tsx        `/ecosystem` what exists around the network: three groups of cards from lib/ecosystem.ts
  pages/Network.tsx          `/network`   (integrator wires) live RPC height per network with an as-of time (components/network/Chains), hanzod and the sovereign L1 (Runs), the designed settlement path (Settlement)
  pages/ProofOfAI.tsx        `/proof-of-ai` (integrator wires) Implemented today (components/poai/Implemented: the Go verifier) apart from Designed (components/poai/Designed: lifecycle, P3Q boundary, anti-farming, cap, Compare)

  pages/Deploy.tsx           `/deploy`    the keyed inference API (Start), the published GPU price list (components/deploy/Gpus.tsx, lib/gpu.ts), console hand-offs, the CLI commands (lib/deploy-commands.ts)
  pages/Inference.tsx        `/inference` the live catalog counts by lab (components/inference/Catalog.tsx, catalog.ts byLab), the endpoints, the first call

  pages/Governance.tsx       `/governance` how changes are proposed and decided: the HIP lifecycle (HIP-0000), then four parts as cards (lib/governance.ts)
  pages/Research.tsx         `/research`   the papers and the HIPs the design rests on (lib/research.ts); the tag is how real what each describes is
  pages/Pricing.tsx          `/pricing`   live model catalog from api.hanzo.ai/v1/models
  components/home/           Hero, HeroArt, Telemetry, Ways, Architecture, Around, Research, Closing

  components/home/           home sections
  components/build/          /build sections; components/economics/ the chart and calculator
  components/pricing/        /pricing sections: Models (the table)
  components/ui/             button (buttonClass, inlineLink, textLink, navLink), card, tag, code (copyable block), section (container, Section, Eyebrow, H1, H2, Label, Disc), reveal, glow, live (the polite status region), start (the three-step first call)
  pages/Security.tsx         `/security`  node transport (README quotes, In progress: in the public code, not confirmed on the wire), PoAI soundness bounds (Designed), security HIPs (lib/security.ts), disclosure from security.txt; components/security/
  pages/Roadmap.tsx          `/roadmap`   gates not dates: running today, the PoAI phases and monetary activation (lib/roadmap.ts, tested), the six parts (PILLARS); components/roadmap/
  components/Compare.tsx     the proof-versus-votes table, shared by home and /economics
  components/Nav.tsx         the header: the wordmark, the mega-menu (nav/Mega.tsx, lg and up) or the drawer (nav/Drawer.tsx, below lg), Foundation, Console
  components/nav/            Mega (five group buttons, one panel each), Drawer (disclosures), Item (label and one line), Chevron
  components/Footer.tsx      six link groups and the small Hanzo group from lib/menu.ts, the socials, the legal row, Your Privacy Choices
  components/Shell.tsx       the frame every route shares (Nav, Footer, Scroll); sets the browser title (one map)
  components/Measure.tsx     @hanzo/event: the first-party stream and the tag manager, one pageview per route
  components/Consent.tsx     the cookie bar and sheet, and "Your Privacy Choices" (the footer links to #choices)
  components/Away.tsx        /login and /signup: replaces the location with LOGIN (from links.ts) carrying the visitor's id
  components/Chat.tsx        the chat dialog
  lib/links.ts               every outbound URL, once (LOGIN, the chat lane and the models URL stay whole strings: scripts/check.mjs looks for them in the build)
  lib/entry.ts               Item (the card shape of /governance and /research) and llmsLine(): the one line public/llms.txt carries for an item
  lib/governance.ts          HIP stages, types, roles, decision rule and the four parts, once; held to public/llms.txt by a test
  lib/research.ts            the papers and HIPs, once; held to public/llms.txt by a test

  lib/pillars.ts             the six pillars, once (held to public/llms.txt by a test; the words are the CTO's spec: sovereign per-model chains, never "subnet")
  lib/ecosystem.ts           the /ecosystem entries, once, tagged by what each page showed; the home strip picks four; held to public/llms.txt by a test
  lib/menu.ts                the header groups (Compute, Network, Developers, Ecosystem, Resources) and footer groups (those, Governance, plus the small Hanzo group), once: pages come from PAGES in routes.ts by group, outside links are links.ts constants, and the one-line blurbs live here
  lib/status.ts              the three status words (a type; no component imports)
  lib/family.ts              FAMILY: Apps · Market · Network, the label, line and address hanzo.ai, hanzo.market and hanzo.network all print (hanzo-inc/site#64); HERE is Network. components/nav/Family.tsx draws it: `bar` in the header from lg, `list` at the top of the drawer and above the footer's socials; same tab, Network aria-current
  lib/market.ts              AREAS: how hanzo.market's work and payments relate to the network (Compute, Verification, Settlement). Each part's tag is read by tagOf() from the roadmap (RUNNING, GATED) or PILLARS item it names, never written; a missing source throws. ALIKE (people and agents hired the same way) and FLOWS (hanzo.market, /agents, /experts, /skills, /mcp, /jobs; never /apps). components/market/Connection.tsx is the #market section at the foot of /marketplace; public/llms.txt carries the same lines (market.test.ts)
  lib/quickstart.ts          the first-call curl shown on /pricing and /build
  lib/request.ts             request(url, init, ms): the one way a network call is made; a deadline, the caller's cancel, no cookies, a typed RequestError (timeout, aborted, status, network)
  lib/format.ts              count(n) and decimals(n, max): the one number formatter (en-US)
  lib/catalog.ts             the model catalog: loadModels() fetches once per page (10 s deadline), countModels() is the one count
  lib/chain.ts               block height from the chain RPC (loading, live, down; 5 s deadline)
  lib/networks.ts            Mainnet, Testnet, Devnet: RPC and chain id
  lib/supply.ts              the whitepaper's supply formulas (eras, allowance, net change) and the short forms 2T AI, 500B
  lib/chat.ts                ask(): the public chat lane (30 s deadline)
  lib/routes.ts              PAGES (path, title, description, group) and LEGACY (every old path and where it goes)
  lib/head.ts                the head of each page from routes.ts (title, description, canonical, og, twitter, robots), fileOf(path), sitemap(paths); pure
  lib/applyHead.ts           the client's move of the document head (Shell)
  lib/visitorLink.ts         useVisitorLink(url): the url with the visitor's id, added after mount (never call `useAnalytics().link()` in render: the id exists only in the browser, so it would not match the prerendered HTML)
  scripts/prerender.mjs      after `vite build`: builds entry-server, writes dist/<path>.html per page (index.html, build.html, providers/join.html), 404.html, sitemap.xml
  public/prerender.js        hides the document when <html data-path> is not the address (the host's SPA fallback is the home page's markup)
docs/proof-of-ai.md          the Proof of AI spec: designed, not live
```

## Shared pieces

- `Tag` (`<Tag is="Designed" />`) is the only status marker. Its one prop is `Live`, `In progress` or `Designed`.
- `links.ts` is the only place a URL is written; pages import the constant. `src/lib/links.test.ts` fails on any `https://` literal in `src/` outside `links.ts`, tests and two files (`Consent.tsx` and `Measure.tsx` keep their own: they must stay byte-identical to the upstream hanzo-apps/network copies they mirror, so upstream changes merge cleanly; that allow-list is exactly those two plus `links.ts`).
- Never link `github.com/luxfi/*`: that organisation is hidden on GitHub and 404s for visitors. Link Lux code at `https://forge.hanzo.ai/luxfi/*` (git.hanzo.ai answers 301 there) or `https://github.com/luxdao/*`; the same test fails on `github.com/luxfi` anywhere in `src/` or `public/` (including `llms.txt`).
- "Get an API key" goes through `useVisitorLink()` (`lib/visitorLink.ts`, used in `ui/start.tsx`), so the visitor's id travels, as it does for `/login`.
- `Code` (`components/ui/code.tsx`) is the one copyable block; Pricing and /build both use it. `commands.ts` holds /build's commands, and `public/llms.txt` must contain every one (a unit test checks).
- `gpu.ts`: `loadGpuPrices(signal)` reads `GPU_PRICES` (api.hanzo.ai/v1/pricing/gpu, anonymous, 10 s deadline through `request()`), checks every field and throws on any bad shape, never filling a default; `useGpuPrices()` is loading, live (tiers and the read time) or down. It is Hanzo's published price list, not stock; launching is the console (`CONSOLE_MACHINES`). No GPU price is ever written in the source.
- `Compare` is the one proof-versus-votes table.
- `request.ts` is the one place a network call is made (chain, models, chat); each caller names its own deadline and the timeout never lives in a component.
- `format.ts` is the one number formatter; `supply.ts` is the one place the supply formulas and their short forms live; the calculator and chart call them.
- `networks.ts` is the one list of chains, with each chain's native currency (mainnet "AI"; none for testnet and devnet, which no source names); /build and `llms.txt` agree with it (a unit test checks).
- The validator command (`hanzo chain up testnet`) is `VALIDATOR_COMMAND` in `commands.ts`; `hanzo fabric` is a deprecated alias and is never printed.
- Numbers become text in `format.ts` (`count`, `decimals`, `significant`) and `supply.ts` (`short`, `shortAI`); components do not retype chain ids or supply figures.
- One style per thing: `H1` and `H2` (the home `H1` has a `big` size), `Label` (small mono uppercase), `Glow`, `Live` (every polite announcement), `textLink` (a link on its own line; it composes `inlineLink`, a link inside a sentence), `navLink` (the header). Do not retype them.
- Page heads and the first section of each page have no entrance animation (`e2e/site.spec.ts`), so the heading paints in the first frame.
- `chat.ts` is the one place the chat endpoint is called.
- `catalog.ts`: Home's telemetry, Inference and Pricing all use `useCatalog()` (one `/v1/models` request per page; `at` is when the answer arrived; an empty catalog is unavailable, never a live zero).
- Each page's title, description, canonical and share tags come from `routes.ts` through `head.ts` (prerender and client moves alike). The footer prints no year, so a page built one year still hydrates the next.
- The header and footer list pages from `menu.ts`, which reads `PAGES` in `routes.ts`: a page appears in the menus by being given a group there. Outside destinations are named in `menu.ts` from `links.ts` constants. The header has no invite button; "Foundation" (`ZOO_FOUNDATION`, zoo.ngo) says nothing more than that name, and "Console" (`CONSOLE`) is the one outlined header action. The mega-menu opens from `lg` (1024px) up; below it the drawer holds the same groups as disclosures. Genesis (`TOKEN_SITE`) is one small secondary link in the footer's Resources and nowhere else. `e2e/nav.spec.ts` holds the header and footer.

## The honesty rule

Every status on the site is `Live`, `In progress` or `Designed`; no other word (not "Beta", "Soon", "Proposed"). Every figure is either read live (block height, model counts) or taken from the whitepaper and sourced. Live today: the Hanzo chain (block height) and the OpenAI-compatible API at api.hanzo.ai (pricing, chat). Designed, not live: Proof of AI rewards and the AI token (see the spec). A designed thing is never written as live. The calculator is labelled illustrative. No prices are hard-coded except the two plan prices the CTO asked for (Pro $15 and Max $95 on /pricing), which link to their source, hanzo.ai/pricing. No returns, dates or invented numbers.

## `/build` proof

`/build` is the developer portal: an index, then Quickstart, Connect an agent, Endpoints, Network details, Validators (the command named, the current release's refusal quoted, nothing to copy), Your own machine, Docs and code, What builders can earn (`src/pages/Build.tsx`). Only commands and endpoints that exist and are tested in CI.

Verified on 29 Nov 2026:

- `npx -y hanzo@9.0.3 mcp --help` runs ("Hanzo MCP Server"); the page prints no tool count (the help line and other sources disagree). On 26 Nov 2026 `npx -y hanzo mcp` answered MCP `initialize` as "hanzo-mcp" 1.1.40 and `tools/list` with 19 tools; the installed hanzo 8.5 CLI has no stdio `mcp` command, so the page prints the `npx` form.
- `npx -y hanzo@9.0.3 chain --help` lists `up`, `status`, `down`; `chain up --help` takes `<NETWORK>`. `link --help` lists host, dial, status, rm, grant, revoke, folders; `login --help` exists. `hanzo link` joins the signed-in organisation's own fleet; it is not a provider marketplace and earns nothing today.
- Anonymous GET, 200, JSON: `/v1/models`, `/v1/pricing/gpu` (the published price list, not stock), `/v1/marketplace/shop` (agents and MCP tools, not machines). `POST /v1/chat/completions` without a key: 401 with `WWW-Authenticate: Bearer` and `keysUrl` https://platform.hanzo.ai/api-keys, which is why `API_KEYS` stays `/api-keys` (the console is a single-page app that serves the same HTML for every path, so a 200 proves nothing; its own "Get API key" action points at `/api-keys`). Chain RPC, mainnet and testnet: `eth_blockNumber` and `eth_chainId` answer 200 hex; chain ids 0x9063 and 0x9062 match `networks.ts`.
- Referral (15%, 12 months) and open-source payout (25% pool) sentences re-read on their docs pages; HIP-1000 gives no percentage and the site gives none.

How each is held in CI: `src/components/build/commands.test.ts` pins every command to its text and to `public/llms.txt`; `src/components/build/endpoints.test.ts` holds each endpoint's documented shape (`ENDPOINTS` in `endpoints.ts`) to an answer recorded from curl in `src/lib/__fixtures__/`; `e2e/build.spec.ts` covers the page. `pnpm endpoints` (`e2e/endpoints.spec.ts`, all `@network`, so excluded from CI) calls each live endpoint and checks status and shape; that is how existence is proven without CI depending on the internet. When a documented shape changes, re-record the fixture and change `endpoints.ts` together.

## `/early` (removed)

The invite gate (code check, queue, `lib/invite.ts`, `components/early/`, `pages/Early.tsx`, `lib/auction.ts`, the `INVITE_VERIFY`, `WAITLIST`, `TOKEN_PURCHASE` and `TOKEN_AUCTION_URL` constants, `e2e/early.spec.ts`) was removed: the site is the open-compute portal and nothing is unlocked by a code. `/early` redirects to `/` (a client `Navigate`, replace). `lib/early.ts` is gone too; no page may print "invite code" (`scripts/check.mjs` fails a prerendered page that does). The two `/v1/network/*` endpoints are not called and `llms.txt` does not name them.

## Routes, redirects and prerendering

`lib/routes.ts` is the one table: `PAGES` (what exists, with its title and description) and `LEGACY` (old paths). `pages/index.ts` wires a page to a component; only wired pages are routed, prerendered, in the sitemap and linked from the 404. Each `LEGACY` entry is one of: `home` (`/early`, `/index`, `/home2`, `/original`, `/blockchain`, `/blockchain/*`, `/web3`: a client `Navigate` to `/`, replace), `leave` (`/status` to STATUS, `/explorer` to EXPLORER: `window.location.replace`, rendered outside Shell so nothing flashes), `account` (`/login`, `/signup`: `Away`, which replaces the location with LOGIN (`https://hanzo.ai/login`) carrying the visitor's anonymous id) and `hanzo` (`/team`, `/zen`, `/contact`, `/dashboard`: the same path on hanzo.ai, from the client, outside Shell). There is no catch-all to hanzo.ai: every other path is `NotFound` inside Shell (title "Page not found · Hanzo Network", `noindex`), so an unknown address says so. A real server 301 belongs in the static server or the ingress config if Hanzo wants one.

`pnpm build` is `vite build && node scripts/prerender.mjs`. The prerender renders each routed page with `react-dom/server` in a `StaticRouter` into the built `index.html` shell and writes it where hanzoai/ingress staticfiles looks first (`<path>.html`, then `<path>/index.html`, before its SPA fallback): `dist/index.html`, `dist/build.html`, `dist/providers/join.html`; also `dist/404.html`, `dist/sitemap.xml`; `public/robots.txt` allows all and names the sitemap. Each file has its own head (`lib/head.ts`) and `<html data-path="/build">`. `Measure` stays mounted (it only runs effects), `Chat` and `Consent` mount after the first client render, and live data renders its loading state on the server, so the server HTML is the first client render and `hydrateRoot` is clean (`e2e/site.spec.ts` fails on any hydration console message). A page must therefore never read `window`, `document`, storage or `navigator` in render, nor call `useAnalytics().link()` in render (use `useVisitorLink`). The fallback `index.html` is the home page's markup: `public/prerender.js` hides the document until `main.tsx` has cleared it when the address is not the marked path.

## Commands

```bash
pnpm install
pnpm dev
pnpm build                                          # vite build, then the prerender (dist/*.html, 404.html, sitemap.xml)
node scripts/check.mjs                              # the gate over dist/ (the prerendered pages, sitemap, no invite code)
pnpm typecheck && pnpm lint && pnpm test
pnpm exec playwright test --grep-invert @network   # e2e on the production build
pnpm links                                          # live-internet link check (on demand; covers every page)
```

Tests: vitest for `src/lib` and CSS variables (`test/`); Playwright (`e2e/`: home, sections, build, economics, pricing, chat, site, privacy) for axe (WCAG 2.2 AA), phone width, the font shipping, redirects, the live telemetry strip, the still hero, the page titles, no console errors, and privacy (`e2e/privacy.spec.ts`: Your Privacy Choices in the footer, the opt-in bar, no hanzo.id link, sign-in to hanzo.ai/login). The home specs mock the chain, so CI never depends on it.

The chat widget answers in place. `src/lib/chat.ts` `ask(messages, signal)` POSTs `{messages}` to `https://api.hanzo.ai/v1/chat/public` (keyless, `credentials: 'omit'`, no Authorization) and returns only `choices[0].message.content`; it throws a `RequestError` on non-200, a timeout or a cancel, throws on an empty answer, and never reads `reasoning_content`. Every request opens with a fixed system message (`SYSTEM` in `chat.ts`: what is live, what is designed, never a price or a date for the AI token) and sets `max_tokens`; the message is never shown or counted in the 10. The widget keeps the conversation in component state (gone on reload), sends the last 10 messages, shows "Thinking…" in a polite status region, and on failure (a 30 s timeout is one, set in `chat.ts` through `request.ts`) says so with Retry and a hanzo.chat link; a 429 says to wait a minute. "Open in Hanzo Chat" (`https://hanzo.chat/?q=<last question>`) is always in the dialog. Tests: `src/lib/chat.test.ts`, `e2e/chat.spec.ts` (endpoint mocked with `page.route`).

`node scripts/check.mjs` is the gate CI runs over `dist/` (no tag in index.html, no hanzo.id, the ingest key resolves). It also asserts the export names `https://api.hanzo.ai/v1/chat/public`, which the widget does.

`hanzoai/node` is source-available (Hanzo Ecosystem License), not open source; the site never says open source about it.

James's hero choices (26 Nov): no pause button; the hero picture does not react to the mouse; the art is inverted in light mode (one place); the globe sits below the words, not behind them.

## Where each claim comes from

Checked on 26 Nov 2026 against Hanzo's repos and the public `hanzoai/papers` repo.

| Claim on the site | Source |
|---|---|
| About 95% matrix multiplication, the check A(Br) = Cr, 1/p with p = 2^61 - 1, at most 2^-122 for two vectors, a trace frontier of about 768 bytes | Proof of AI paper, https://papers.hanzo.ai/pdfs/hanzo-proof-of-ai.pdf |
| Validator-voted networks such as Bittensor (named once, in Compare) | `hanzo-consensus-ai/sections/09-related-work.tex` in `hanzoai/papers` |
| The market maker H(Psi,Theta) = Psi*Theta = kappa (a design; no contract) | `sections/hmm.tex` in `hanzoai/papers` |
| Mainnet's coin is AI | the explorer config (`NETWORK_CURRENCY_SYMBOL: "AI"`, 18 decimals). No source states a symbol for testnet or devnet, so the table shows none |
| Chain ids 36963, 36962, 36964 | `README.md` of `hanzoai/node` and each RPC's `eth_chainId` |
| `hanzo chain up <network>`, `status`, `down` | `hanzo chain --help` and `hanzo chain up --help` (the CLI) |
| hanzod is one Rust daemon per machine; the post-quantum handshake and ML-DSA validator identities | `hanzoai/node` (public): `daemon/src/main.rs` lines 4 to 10 ("the single unified Hanzo daemon per machine", "One Rust binary for": the Dev runtime, local inference, the opt-in blockchain validator) and `bot` and `team` subsystems built in `main.rs` (lines 189 and 190); `README.md` line 8 ("post-quantum handshake") and line 47 ("ML-DSA-65 identity") |
| The six pillars and their tags: Live for "Maximum utility per node" (the node operator guide and `hanzoai/node`), Designed for "Multi-intelligence consensus" (HIP-0901, a draft), In progress for agentic commerce (docs.hanzo.ai/docs/agents) and for research (HIP-1334, a draft partly built), Designed for the DAO work board (work.hanzo.network says no bounties are live) | each page named; checked 26 Nov 2026 |
| "Sovereign per-model chains" is Designed | No public page describes per-model chains. The source is the CTO's redesign handoff spec (`docs/redesign-handoff-spec.md`, branch `feat/network-v2` of hanzo-apps/network). HIP-0024 (https://hips.hanzo.ai/docs/hip-0024-hanzo-sovereign-l1-chain-architecture/) describes only the live chain as a sovereign L1 with its own validator set, so the pillar links the explorer for that half |
| hanzod's children (Live), the validator mesh (In progress), chain 36963 answering with client hanzod (Live, `web3_clientVersion`), the sovereign L1 (Designed: HIP-0024 specifies it, HIP-0000 says the live chain is not yet one), settlement stages on /network | `hanzoai/node` `daemon/src/main.rs` lines 4 to 10 and README lines 3 to 8; HIP-0024; HIP-0000. Stage roles and P3Q: `docs/proof-of-ai.md`. Designed |
| /proof-of-ai lifecycle, P3Q maturity boundary, anti-farming rules, cap 2T AI | `docs/proof-of-ai.md` (copy at https://github.com/hanzo-apps/network/blob/main/docs/proof-of-ai.md, public on 29 Nov 2026); the maths lines are the Proof of AI paper. Designed |
| Phase 0: a Go verifier for the matrix checks, 22 tests | `luxfi/crypto`, `poi/`, on the Hanzo forge (https://forge.hanzo.ai/luxfi/crypto/src/branch/main/poi): 22 `func Test` counted from a shallow clone on 26 Nov 2026. No claim of a Rust or Solidity implementation |
| /ecosystem entries and tags | Each link loaded and read on 26 Nov 2026. hanzo.vote was opened in a browser: it shows a dashboard that says no address is on record for the Governor (so In progress). work.hanzo.network's board is up; the site's own earlier check found no Hanzo bounties (so Designed). Lux Network and Zoo Labs are tagged Live as sites only; nothing the Lux site says about its chains is repeated as fact. `github.com/luxdao/contracts` is a public repo whose README describes the Lux Governor Protocol, a Safe Zodiac module |
| Author royalty: prove control of a repository; a ledger; payouts settled by hand | HIP-1000, https://hips.hanzo.ai/docs/hip-1000-author-royalty. The public page gives no percentage, so the site gives none |
| Node transport: post-quantum handshake, ML-DSA-65 identities (/security, In progress; vendor/lux-node/README.md lines 31-34 calls the handshake's identity a claim, not a proof) | `hanzoai/node` README lines 7 to 9 and 47 to 48, quoted unchanged (raw README, 29 Nov 2026); present tense, build and run steps given. Licence: Hanzo Ecosystem License (source-available) |
| Security HIPs on /security (0005, 0084, 0085, 0086, 0088, 0098) | Front matter on hanzoskills.com/skills/hip-XXXX/SKILL.md, 29 Nov 2026: all `status: Final`; implementation fields as printed (0005 Rust and Go partial, 0084 Go partial, 0085 and 0086 Go shipped, 0088 Go shipped and Rust none, 0098 none). Our tag: In progress when an implementation is reported, Designed when none. Pages at hips.hanzo.ai/docs/ load (200) |
| Reporting address security@hanzo.ai | `/.well-known/security.txt` on hanzo.network and hanzo.ai (RFC 9116, 29 Nov 2026); policy hanzo.ai/security. `hanzoai/node` has no SECURITY.md (404) |
| /roadmap phase gates | Whitepaper sections 9.8 and 10.1 to 10.6 (papers.hanzo.ai/pdfs/hanzo-ai-chain.pdf), matching the P3Q maturity boundary in `docs/proof-of-ai.md` |

| GPU tiers and hourly prices on /deploy | Read live from `GET https://api.hanzo.ai/v1/pricing/gpu` (anonymous; checked 29 Nov 2026: three H100 tiers, 200). Not availability |
| `hanzo pricing gpu` (works signed out) and `hanzo compute machines --help` | Run as `npx -y hanzo@9.0.3 <command> --help` on 29 Nov 2026 |
| Launch a machine in the console | https://platform.hanzo.ai/machines and /gpus/pricing, both 200 on 29 Nov 2026 |

| Governance: the HIP lifecycle (Idea, Draft, Review, Last Call of 14 days, Final, Superseded), types, roles, "rough consensus" | HIP-0000, a Living Meta proposal, https://hips.hanzo.ai/docs/hip-0000-hanzo-ai-architecture-framework (the same text as hanzoskills.com/skills/hip-0000/SKILL.md). Only its process section is used; its architecture text (an L2 on Lux, Proof of Compute) disagrees with the rest of this site and is not repeated |
| Hanzo Vote is In progress; the Work board is Designed | Loaded in a browser on 29 Nov 2026: hanzo.vote says "No address on record for the Governor"; work.hanzo.network shows "0 open tasks" in each of its six areas |
| DAO treasury is Designed, with no figure | `docs/proof-of-ai.md` and the AI Chain paper abstract set part of the supply aside for the DAO; the amount conflicts with HIP-0001 (1B), so none is printed |
| /research papers and their dates | The PDFs read on 29 Nov 2026: AI Chain "Working draft: 18 August 2026"; Proof of AI "June 2026". Each sentence is from the abstract. The Oct 2024 Network Whitepaper links to a GitHub raw file the build environment could not load, so it is left off |
| HIP statuses on /research | Each HIP page, 29 Nov 2026: 0000 Living (Meta); 0001, 0024 and 1000 Final; 0901 and 1334 Draft (Standards Track). HIP-0001's page title is "AI Token - Hanzo's Native Currency" (its address says ai-coin) |
| `github.com/hanzoai/papers` is the papers' source | Linked as "GitHub" from the papers index; github.com answered 403 to the build environment's proxy, so it was not loaded there |

Left off the site on purpose:

- `hanzo fabric` is a deprecated alias of `hanzo chain`. The site prints `hanzo chain` only, and a test forbids "fabric".
- Hosted MCP tool counts differ by source (115, 127, 128), so the site prints no count.
- `/v1/models/providers` (returns bare names such as enso, kai, speech; no source explains them) is not shown.
- Named hardware tiers, an invite points programme and Phase 1 "early miners" have no source and stay off the site.
- The token sale (`hanzo-inc/token`) is legal-gated and must not be mentioned.

## Analytics version

`@hanzo/event` stays at 0.3.66. 0.3.73 (checked 26 Nov 2026) no longer calls Google consent mode (`gtag("consent", ...)`) or the Meta pixel's `consent` revoke and grant that 0.3.66 makes, so the bump changes consent behaviour; `Consent.tsx` and `Measure.tsx` stay byte-identical to upstream and are not changed for it. Revisit when Hanzo says where consent signalling moved.

## Serving chain

```
push to main (hanzo-apps/network, GitHub is home)
  -> .github/workflows/cicd.yml   hanzoai/ci build.yml@v2, reads hanzo.yml
       test:  one step: frozen install, typecheck, lint, unit, build, scripts/check.mjs, Playwright (not @network)
       site:  slug `network`, dir dist -> Sites plane (api.hanzo.ai/v1/projects)
  -> s3://hanzo-sites/hanzo/network   org hanzo (hanzo-apps maps to it) + slug
  -> hanzoai/ingress staticFiles      universe infra/aws/routes/sites.yaml,
                                      hanzo-network-static, spaMode (deep links
                                      reach index.html for the router)
```

No image and no pod. Cloudflare proxies hanzo.network to the AWS balancer. The
`@network` link check (every page) runs on demand (`pnpm links`), not in CI.

## Sign-in and measurement

- Sign-in is hanzo.ai's page: `LOGIN` in `src/lib/links.ts` (`https://hanzo.ai/login`).
  `Away` carries the visitor's anonymous id there (`useAnalytics().link`). Nothing links
  to hanzo.id; `check.mjs` and `e2e/privacy.spec.ts` fail a build that does.
- Measurement is @hanzo/event, mounted by `Measure` in `src/components/Measure.tsx`:
  the stream to api.hanzo.ai/v1/event (one pageview per route) and the tag
  manager, which loads GA4 and the Meta Pixel from project `network`'s tag set
  (`/v1/project/tags?key=pk-YJ2e…`) as cloud's rule allows (@hanzo/event 0.3.66:
  Global Privacy Control loads neither). Both name that project's key;
  before @hanzo/event 0.3.58 the tag request carried none and got no tags, and
  the stream was filed under hanzo.ai's project. No platform id lives
  in this repo; `scripts/check.mjs` fails a build whose index.html names one.
  The stream is first party and runs for every visitor; `Consent` (this site's
  Tailwind copy of @hanzo/ui/consent: bar, Manage preferences sheet, Accept all,
  × for essential only) words and draws what @hanzo/ui's says and draws, by the
  rule cloud serves (@hanzo/event `consentPolicy().mode`): eu the bar and opt-in
  sheet, us_privacy no bar and an opt-out sheet saved as each switch moves, global
  a notice whose × records it seen. "Your Privacy Choices" (California's icon) is
  in the footer (every page shares it); a page without one gets it fixed to the foot of the window. Theme tokens for every colour and state, 12px buttons in a
  16px card, 13px type.
- API calls go to api.hanzo.ai/v1 (models, event, tags); the block height comes from api.hanzo.network.

## Providers and marketplace

- `/providers` (`pages/Providers.tsx`): three Tagged rows: `hanzo link` joins the signed-in org's own fleet (In progress: --help read, not run with an account; not a public provider market, earns nothing), a node and, later, a validator (In progress; the current release refuses `hanzo chain up`, quoted), Proof of AI rewards (Designed; no numbers, dates or returns). CTA to `/providers/join` and `CONSOLE_NODES`.
- `/providers/join` (`pages/ProvidersJoin.tsx`): four steps from `lib/provider-commands.ts` (`npm install -g hanzo`, `hanzo login`, `hanzo link`, `hanzo link status`; no validator step, because the current release refuses `hanzo chain up`). Each was run with `--help` from npm `hanzo` 9.0.3 on 29 Nov 2026. `hanzo.sh` is not printed: it could not be fetched to verify it is a script. `provider-commands.test.ts` holds `public/llms.txt` to every command and forbids "fabric".
- `/marketplace` (`pages/Marketplace.tsx`, `lib/marketplace.ts`): `loadListings(signal)` reads `MARKETPLACE_SHOP` (10 s deadline). A malformed listing is dropped and counted (`dropped`, shown on the page); an answer without a `listings` array is down. States: loading, live with `asOf`, empty ("No public listings right now"), unavailable. A card links only to the listing's own `/docs/...` path resolved against docs.hanzo.ai; the console has no proven per-listing URL, so only the general `CONSOLE_MARKETPLACE` is linked. Fixture: `e2e/fixtures/marketplace.json` (real answer, 29 Nov 2026).
- The "How it works" steps on `/marketplace` (hire, accept, deliver, release or dispute; what an org may list) are the summaries of `POST /v1/marketplace/jobs`, `/jobs/{id}/accept`, `/deliver`, `/release`, `/dispute` and `POST /v1/marketplace/listings` in https://api.hanzo.ai/v1/openapi.json (read 29 Nov 2026). The page tags none of it: those calls need an account and were not exercised here.

## The Hanzo family and hanzo.market (11 Dec 2026)

- hanzo.market (hanzoai/market) runs installs, per-call payments (x402) and escrow jobs over api.hanzo.ai. None of it goes through the network's settlement path (A-Chain, Z-Chain), which is Designed; the section says so and tags the payments In progress (the agentic-commerce pillar's tag).
- The explorer exists and has real data: explore.hanzo.network (a Blockscout front end) reads `https://api-explore.lux.network/v1/indexer/hanzo` (`/stats`, `/blocks`, `/transactions`; read on 11 Dec 2026, height 42990 equal to mainnet `eth_blockNumber`). By the one-store path (hanzo-inc/site#64), a payment links there only when its record carries a real chain transaction hash; this site prints no payment of its own.
- The family words are fixed across the three sites; change them on all three or none.

## Compute backends (audited 29 Nov 2026)

What the site can show is decided by what api.hanzo.ai answers anonymously (production ran hanzo-inc/cloud at aa371943). Read this before adding a compute feature.

| Need | Endpoint | Anonymous? | On the site |
|---|---|---|---|
| Machine and GPU inventory, sizes, regions | `/v1/compute/sizes`, `/regions`, `/gpus`, `/machines`, `/fleet` | No (401, org-gated on purpose: hanzoai/cloud `apps/compute/compute.go` 472-486) | Hand-off to `CONSOLE_MACHINES` |
| Price quotes | `GET /v1/pricing/gpu` | Yes, CORS `*` | `/deploy` shows it live as the published price list, never as stock. `POST /v1/compute/machines` with `dryRun` quotes but needs a key. `/v1/pricing/compute` presets price the "GPU" preset like a CPU size: not used |
| Provisioning | `POST /v1/compute/machines` | No | Hand-off to the console, or `hanzo compute machines` |
| Provider registration | none public; `hanzo link` joins the signed-in org's own fleet | No | `/providers/join` prints the commands; nothing pays out |
| Network-wide compute counts | none (`/v1/ai/router/stats`, `/v1/explorer/indexers` 401; `/v1/platform/fleet` 403) | No | No machine, GPU or provider count anywhere on the site |

## Speed (Lighthouse, LCP <= 2.5 s and CLS <= 0.05)

- Every prerendered page preloads the Zen variable font with the HTML (`scripts/prerender.mjs`), so a heading's face does not wait for the stylesheet to name it; this took about 0.5 s off mobile LCP on the text-led pages.
- Only the home page preloads the hero picture; a phone gets `poster-1280.webp` (32 KB, `<picture>` in `HeroArt.tsx` and a matching `media` preload in `index.html`), larger screens `poster.webp`. `scripts/check.mjs` fails a build that breaks either rule.
- `/inference`'s lab list is one fixed height (it scrolls inside), loading or live, and the read-time line keeps its space, so nothing below it moves (an e2e measures `#endpoint` before and after).
- Measure: `npx lighthouse@12.6.1 <url> --only-categories=performance` (mobile is simulated slow 4G with a 4x CPU slowdown). One run varies by about 0.3 s; judge by the median of three.
- Production, 29 Nov 2026 (after #9): every page's mobile LCP median is 2.13 to 2.32 s (home 2.30 s, was 3.02 s), desktop LCP 0.40 to 0.82 s, CLS 0 on every page at both sizes.

## Open blockers and gaps

- **Validators cannot be started.** On 29 Nov 2026 `hanzo chain up testnet` (npm hanzo 9.0.3, after `hanzo host start`) answered `hanzod refused (422): no pinned digest for linux-amd64`: hanzod's release pins no chain build. The site names the command and quotes the refusal; it offers nothing to copy until a release pins one.

- **AI supply conflict (blocker).** The site's design figure is a 2T cap (`docs/proof-of-ai.md`, `supply.ts`); HIP-0001 says 1,000,000,000 AI. Figures are unchanged and labelled Designed; no page remarks on the difference. Hanzo must pick one before anything about supply is called final.
- **No HTTP 404 status.** Unknown paths render the 404 page (noindex) but answer 200: the ingress serves `index.html` for them (`spaMode`). Every page is now a prerendered file, so the `hanzo-network-static` staticFiles entry in universe `infra/aws/routes/sites.yaml` can set `errorPage404: 404.html` and drop `spaMode`; that is a change to the infra repo, not this one.
- **Machine marketplace.** There is no public inventory, quote-without-account, provisioning or provider-registration endpoint; `/deploy`, `/providers` and `/providers/join` hand off to platform.hanzo.ai. Build an in-site compute market only after such endpoints exist.
- **MCP tool count.** `hanzo mcp --help` says 13 HIP-0300 tools; on 26 Nov `tools/list` answered 19; hosted counts differ again. The site prints none.
- **hanzo.sh installer** is not printed: it could not be fetched from the build sandbox to confirm it serves a script. `npm install -g hanzo` is printed instead.
