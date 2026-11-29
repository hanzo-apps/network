import { useEffect, useState } from 'react'
import { GPU_PRICES } from './links'
import { request } from './request'

/** How long the price list has to answer before /deploy says it is unavailable. */
const WAIT_MS = 10_000

/** One row of Hanzo's published GPU price list. Not stock: it says nothing about what is free to launch. */
export type GpuTier = { id: string; name: string; gpus: string; vram: string; vcpus: number; memoryGB: number; priceHourly: number }

const str = (v: unknown): v is string => typeof v === 'string' && v !== ''
const num = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v)

function tier(v: unknown): GpuTier {
  const t = (typeof v === 'object' && v !== null ? v : {}) as Record<string, unknown>
  const { id, name, gpus, vram, vcpus, memoryGB, priceHourly } = t
  if (!str(id) || !str(name) || !str(gpus) || !str(vram) || !num(vcpus) || !num(memoryGB) || !num(priceHourly) || priceHourly <= 0) {
    throw new Error('bad GPU tier')
  }
  return { id, name, gpus, vram, vcpus, memoryGB, priceHourly }
}

/** The published tiers, every field checked. Any bad shape throws; no default is ever filled in. */
export async function loadGpuPrices(signal?: AbortSignal): Promise<GpuTier[]> {
  const res = await request(GPU_PRICES, { signal }, WAIT_MS)
  const body = (await res.json()) as { tiers?: unknown } | null
  if (!body || !Array.isArray(body.tiers) || body.tiers.length === 0) throw new Error('bad GPU price list')
  return body.tiers.map(tier)
}

export type GpuPrices = { status: 'loading' } | { status: 'live'; tiers: GpuTier[]; at: Date } | { status: 'down' }

/** loading until the list answers, then live with the tiers and the time they were read, or down. */
export function useGpuPrices(attempt = 0): GpuPrices {
  const [state, setState] = useState<GpuPrices>({ status: 'loading' })
  useEffect(() => {
    const ctl = new AbortController()
    setState({ status: 'loading' })
    loadGpuPrices(ctl.signal).then(
      (tiers) => ctl.signal.aborted || setState({ status: 'live', tiers, at: new Date() }),
      () => ctl.signal.aborted || setState({ status: 'down' }),
    )
    return () => ctl.abort()
  }, [attempt])
  return state
}
