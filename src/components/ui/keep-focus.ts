import { useRef } from 'react'

/**
 * Retry buttons unmount when the thing they retry starts loading, which would drop keyboard focus to <body>.
 * Put `props` on a container that stays mounted and call `keep()` from the Retry click: focus moves to the container.
 */
export function useKeepFocus() {
  const ref = useRef<HTMLDivElement>(null)
  return { keep: () => ref.current?.focus(), props: { ref, tabIndex: -1, className: 'outline-none' } as const }
}
