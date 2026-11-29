/** The one place numbers become text: en-US, grouped by thousands. */

const places = (max: number) => new Intl.NumberFormat('en-US', { maximumFractionDigits: max, useGrouping: true })
const whole = places(0)

const finite = (n: number) => {
  if (!Number.isFinite(n)) throw new RangeError(`not a number: ${n}`)
}

/** A count with thousands separators, to the nearest whole number: 1052729 is "1,052,729". */
export function count(n: number): string {
  finite(n)
  return whole.format(n)
}

/** A number with thousands separators and at most `max` decimal places, none of them trailing zeros. */
export function decimals(n: number, max: number): string {
  finite(n)
  return places(max).format(n)
}

/** A number with thousands separators rounded to `digits` significant digits: 7.8125 at 3 is "7.81". */
export function significant(n: number, digits: number): string {
  finite(n)
  return new Intl.NumberFormat('en-US', { maximumSignificantDigits: digits, useGrouping: true }).format(n)
}

/** The time a live figure was read, in UTC so every visitor sees the same words: 2026-11-29 14:05:09 UTC. */
export function asOf(d: Date): string {
  if (Number.isNaN(d.getTime())) throw new RangeError('not a time')
  return `${d.toISOString().slice(0, 19).replace('T', ' ')} UTC`
}

/** A US dollar amount with exactly two decimals: 3.48 is "$3.48". */
export function usd(n: number): string {
  finite(n)
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)
}
