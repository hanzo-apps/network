// Every outbound address the site uses. Each was loaded and read on 26 Nov 2026.

export const RPC_MAINNET = 'https://api.hanzo.network/v1/bc/hanzo/rpc'
export const RPC_TESTNET = 'https://api.hanzo-test.network/v1/bc/hanzo/rpc'

export const DOCS = 'https://docs.hanzo.ai'
export const DOCS_NETWORK = 'https://docs.hanzo.ai/docs/network'
export const DOCS_AGENTS = 'https://docs.hanzo.ai/docs/agents'
export const DOCS_MCP = 'https://docs.hanzo.ai/docs/mcp/'
export const DOCS_LLMS = 'https://docs.hanzo.ai/llms.txt'
export const DOCS_LLMS_FULL = 'https://docs.hanzo.ai/llms-full.txt'
export const DOCS_OSS_PAYOUTS = 'https://docs.hanzo.ai/docs/proof-of-ai/oss-payouts'
export const DOCS_REFERRALS = 'https://docs.hanzo.ai/docs/referrals'
export const DOCS_OPENAPI = 'https://docs.hanzo.ai/docs/openapi/'
export const DOCS_QUICKSTART = 'https://docs.hanzo.ai/docs/quickstart/'
export const DOCS_GUIDES = 'https://docs.hanzo.ai/docs/guides'
export const DOCS_CHOOSE_ARCH = 'https://docs.hanzo.ai/docs/choose-architecture'
export const DOCS_COOKBOOK = 'https://docs.hanzo.ai/docs/guides/cookbook/'
/** The node operator guide: what runs today and what is roadmap. */
export const NODE_GUIDE = 'https://docs.hanzo.ai/docs/proof-of-ai/node-operator'
export const NODE_REPO = 'https://github.com/hanzoai/node'
export const GITHUB_ORG = 'https://github.com/hanzoai'
export const CLI_RELEASES = 'https://github.com/hanzoai/cli/releases'

export const WHITEPAPER = 'https://papers.hanzo.ai/hanzo-ai-chain/'
/** The page above shows only the abstract; section references point here. */
export const WHITEPAPER_PDF = 'https://papers.hanzo.ai/pdfs/hanzo-ai-chain.pdf'
/** The Proof of AI paper: the design and its soundness bounds. */
/** The Go verifier for the matrix checks (luxfi/crypto, poi): 22 `func Test` read on 26 Nov 2026. */
export const GO_VERIFIER = 'https://git.hanzo.ai/luxfi/crypto/src/branch/main/poi'
export const POAI_PDF = 'https://papers.hanzo.ai/pdfs/hanzo-proof-of-ai.pdf'
/** Related work in the Hanzo consensus paper: how the design contrasts with validator-voted networks. */
export const RELATED_WORK = 'https://github.com/hanzoai/papers/blob/main/hanzo-consensus-ai/sections/09-related-work.tex'
/** The market-maker section of the network whitepaper source: a draft. */
export const MARKET_PAPER = 'https://github.com/hanzoai/papers/blob/main/sections/hmm.tex'
export const POAI_BLOG = 'https://hanzo.blog/proof-of-ai/'
export const HIP_0901 = 'https://hips.hanzo.ai/docs/hip-0901-proof-of-ai-native-execution-proofs'
export const HIP_1000 = 'https://hips.hanzo.ai/docs/hip-1000-author-royalty'
export const HIP_1334 = 'https://hips.hanzo.ai/docs/hip-1334-research-unified-runtime'
/** Proofs about Hanzo's agent and ML systems. None is about Proof of AI. */
export const PROOFS = 'https://proofs.hanzo.network'

export const EXPLORER = 'https://explore.hanzo.network'
export const STATUS = 'https://status.hanzo.network'
export const STATUS_AI = 'https://status.hanzo.ai'
export const WORK = 'https://work.hanzo.network'
export const WORKS = 'https://hanzo.works'
export const VOTE = 'https://hanzo.vote'
export const HIPS = 'https://hips.hanzo.ai'
export const PAPERS = 'https://papers.hanzo.ai'

export const HANZO = 'https://hanzo.ai'
export const HANZO_APP = 'https://hanzo.app'
export const HANZO_APP_LEARN = 'https://hanzo.app/learn'
export const HANZO_TEAM = 'https://hanzo.team'
export const HANZO_AGENCY = 'https://hanzo.agency'
export const HANZO_UNIVERSITY = 'https://hanzo.university'
export const LOGIN = 'https://hanzo.ai/login'
export const PRIVACY = `${HANZO}/privacy`
export const TERMS = `${HANZO}/terms`
export const AUP = `${HANZO}/aup`
export const ZEN = 'https://hanzo.ai/zen'
export const HANZO_CHAT = 'https://hanzo.chat'
/** This site, for the one place an absolute address is needed: the chat's system message. */
export const SITE = 'https://hanzo.network'

const API = 'https://api.hanzo.ai'
export const API_MCP = `${API}/v1/mcp`
export const API_CHAT = `${API}/v1/chat/completions`
export const CHAT_LANE = 'https://api.hanzo.ai/v1/chat/public'
export const MODELS_URL = `${API}/v1/models`
/** The invite gate: POST a code, get {valid}. */
export const INVITE_VERIFY = `${API}/v1/network/invite/verify`
/** The queue: POST an email or handle and a role, get 202. */
export const WAITLIST = `${API}/v1/network/waitlist`

export const API_KEYS = 'https://platform.hanzo.ai/api-keys'
export const PLANS = 'https://hanzo.ai/pricing'
export const DISCORD = 'https://discord.gg/CJCyAsm9Vr'
export const TELEGRAM = 'https://t.me/hanzoai'
export const X = 'https://x.com/hanzoai'
export const LINKEDIN = 'https://linkedin.com/company/hanzo-ai'
export const FACEBOOK = 'https://facebook.com/hanzoinc'
export const BLUESKY = 'https://bsky.app/profile/hanzoai.bsky.social'
export const REDDIT = 'https://www.reddit.com/r/HanzoAI/'
export const TIKTOK = 'https://www.tiktok.com/@hanzoinc'
export const INSTAGRAM = 'https://www.instagram.com/hanzoinc'

export const TOKEN_SITE = 'https://ico.hanzo.network'
export const TOKEN_PURCHASE = 'https://ico.hanzo.network/purchase'
export const TOKEN_AUCTION_URL = 'https://ico.hanzo.network/v1/auction'

// Header and footer
/** The Zoo Labs Foundation's site, the header's Foundation link; read 29 Nov 2026 (200). It says nothing else about Zoo. */
export const ZOO_FOUNDATION = 'https://zoo.ngo'
/** The Hanzo console, the header's Console action; read 29 Nov 2026 (200). */
export const CONSOLE = 'https://platform.hanzo.ai'
/** The console's API keys page (listed in its manifest); read 29 Nov 2026 (200). */
export const CONSOLE_API_KEYS = 'https://platform.hanzo.ai/settings/api-keys'

// /network and /proof-of-ai
/** HIP-0024, the sovereign L1 (read 29 Nov 2026). */
export const HIP_0024 = 'https://hips.hanzo.ai/docs/hip-0024-hanzo-sovereign-l1-chain-architecture/'
/** The Proof of AI spec in this site's public repo (docs/proof-of-ai.md; the repo answered unauthenticated on 29 Nov 2026). */
export const POAI_SPEC = 'https://github.com/hanzo-apps/network/blob/main/docs/proof-of-ai.md'

// /security and /roadmap (read 29 Nov 2026)
/** The node README: the post-quantum handshake (line 8) and ML-DSA-65 identities (line 47) are quoted from it. */
export const NODE_README = 'https://raw.githubusercontent.com/hanzoai/node/main/README.md'
/** RFC 9116 file served by this site; names the reporting address and the policy page. */
export const SECURITY_TXT = 'https://hanzo.network/.well-known/security.txt'
export const SECURITY_POLICY = 'https://hanzo.ai/security'
export const SECURITY_EMAIL = 'mailto:security@hanzo.ai'
export const HIP_0005 = 'https://hips.hanzo.ai/docs/hip-0005-post-quantum-security-for-ai-infrastructure'
export const HIP_0084 = 'https://hips.hanzo.ai/docs/hip-0084-pulsar-m-dkg'
export const HIP_0085 = 'https://hips.hanzo.ai/docs/hip-0085-wallet-pq-account-type'
export const HIP_0086 = 'https://hips.hanzo.ai/docs/hip-0086-tx-auth-envelope'
export const HIP_0088 = 'https://hips.hanzo.ai/docs/hip-0088-session-kem'
export const HIP_0098 = 'https://hips.hanzo.ai/docs/hip-0098-governance-upgrade-keys'

/* /deploy and /inference */
/** Hanzo's published GPU price list; read when /deploy loads. Anonymous. Not stock. */
export const GPU_PRICES = `${API}/v1/pricing/gpu`
/** The console page where a signed-in visitor launches a machine. */
export const CONSOLE_MACHINES = 'https://platform.hanzo.ai/machines'
/** The console's own GPU price page. */
export const CONSOLE_GPU_PRICING = 'https://platform.hanzo.ai/gpus/pricing'

// /providers, /providers/join and /marketplace (read 29 Nov 2026; each console path is in platform.hanzo.ai's manifest and answered 200)
export const CONSOLE_NODES = 'https://platform.hanzo.ai/nodes'
export const CONSOLE_MACHINES = 'https://platform.hanzo.ai/machines'
export const CONSOLE_MARKETPLACE = 'https://platform.hanzo.ai/marketplace'
export const CONSOLE_SIGNUP = 'https://platform.hanzo.ai/signup'
export const MARKETPLACE_SHOP = `${API}/v1/marketplace/shop`
export const NPM_HANZO = 'https://www.npmjs.com/package/hanzo'

// /governance and /research. Each address was loaded and read on 29 Nov 2026.
/** HIP-0000, a Living Meta proposal: the HIP process (lifecycle, types, decision making, roles). */
export const HIP_0000 = 'https://hips.hanzo.ai/docs/hip-0000-hanzo-ai-architecture-framework'
/** HIP-0001, Final: its page title is "AI Token - Hanzo's Native Currency". */
export const HIP_0001 = 'https://hips.hanzo.ai/docs/hip-0001-ai-coin-hanzos-native-currency'
/** HIP-0024, Final: Hanzo as a sovereign L1 with its own validator set. */
export const HIP_0024 = 'https://hips.hanzo.ai/docs/hip-0024-hanzo-sovereign-l1-chain-architecture'
/** The papers' LaTeX and PDFs, linked from the papers index as "GitHub". */
export const PAPERS_REPO = 'https://github.com/hanzoai/papers'

// /build, the developer portal. Each was fetched on 29 Nov 2026 (200, anonymous).
/** The published GPU price list. A price list, not stock. */
export const API_PRICING_GPU = `${API}/v1/pricing/gpu`
/** Public marketplace listings: agents and MCP tools, not machines. */
export const API_MARKETPLACE_SHOP = `${API}/v1/marketplace/shop`
