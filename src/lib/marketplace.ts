import { useEffect, useState } from 'react'
import { DOCS, MARKETPLACE_SHOP } from './links'
import { request } from './request'

/** How long the shop has to answer before the page says "unavailable". */
const WAIT_MS = 10_000

export type Listing = {
  id: string
  kind: 'agent' | 'mcp'
  title: string
  description: string
  category: string
  /** US dollars; 0 is free. */
  price: number
  seller: string
  /** null when nobody has rated it. */
  rating: number | null
  reviews: number
  installs: number
  /** A docs.hanzo.ai address, only when the shop gave a /docs/ path. */
  docs: string | null
}

export type Shop = { listings: Listing[]; total: number; dropped: number }

const obj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v)
const str = (v: unknown): v is string => typeof v === 'string' && v !== ''
const num = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0

/** The listing, or null when any field the page shows is missing or of the wrong type. Reads only what the page shows. */
export function toListing(raw: unknown): Listing | null {
  if (!obj(raw) || !obj(raw.seller) || !obj(raw.reputation)) return null
  const { id, kind, title, description, category, price, currency, docs } = raw
  const { rating, reviews, installs } = raw.reputation
  const dollars = typeof price === 'string' && price.trim() !== '' ? Number(price) : NaN
  if (!str(id) || (kind !== 'agent' && kind !== 'mcp') || !str(title) || typeof description !== 'string' || !str(category)) return null
  if (!Number.isFinite(dollars) || dollars < 0 || currency !== 'USD') return null
  if (!str(raw.seller.org) || !num(reviews) || !num(installs)) return null
  if (rating !== null && !(typeof rating === 'number' && Number.isFinite(rating) && rating >= 0 && rating <= 5)) return null
  return {
    id,
    kind,
    title,
    description,
    category,
    price: dollars,
    seller: raw.seller.org,
    rating,
    reviews,
    installs,
    docs: typeof docs === 'string' && /^\/docs\/[\w\-./]*$/.test(docs) && !docs.includes('..') ? DOCS + docs : null,
  }
}

/** Parse the shop's answer. A malformed listing is dropped and counted, never shown and never hidden: `dropped` says how many. An answer that is not {listings: [], total} is an error. */
export function parseShop(body: unknown): Shop {
  if (!obj(body) || !Array.isArray(body.listings)) throw new Error('bad marketplace response')
  const listings: Listing[] = []
  for (const r of body.listings) {
    const l = toListing(r)
    if (l) listings.push(l)
  }
  const total = typeof body.total === 'number' && Number.isFinite(body.total) && body.total >= 0 ? body.total : body.listings.length
  return { listings, total, dropped: body.listings.length - listings.length }
}

/** The public listings: anonymous, no cookies. Throws a RequestError on a non-200, a timeout or a cancel. */
export async function loadListings(signal?: AbortSignal): Promise<Shop> {
  const res = await request(MARKETPLACE_SHOP, { signal }, WAIT_MS)
  return parseShop(await res.json())
}

type ListingsState = { status: 'loading' } | ({ status: 'live'; at: Date } & Shop) | { status: 'down' }
export type Listings = ListingsState & { retry: () => void }

/** loading, then live with the listings and the time they were read, or down. `retry` asks again. */
export function useListings(): Listings {
  const [state, setState] = useState<ListingsState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)
  useEffect(() => {
    const ctl = new AbortController()
    setState({ status: 'loading' })
    loadListings(ctl.signal).then(
      (s) => ctl.signal.aborted || setState({ status: 'live', at: new Date(), ...s }),
      () => ctl.signal.aborted || setState({ status: 'down' }),
    )
    return () => ctl.abort()
  }, [attempt])
  return { ...state, retry: () => setAttempt((n) => n + 1) }
}
