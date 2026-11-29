import { useEffect, useState } from 'react'
import { useAnalytics } from '@hanzo/event/react'

/**
 * `url` carrying the visitor's anonymous id (@hanzo/event `link`), as /login does.
 * The id exists only in the browser, and pages are prerendered, so the first render
 * (server and hydration alike) is `url` itself and the id is added once mounted.
 * Never call `useAnalytics().link()` during render on a page.
 */
export function useVisitorLink(url: string): string {
  const analytics = useAnalytics()
  const [href, setHref] = useState(url)
  useEffect(() => setHref(analytics.link(url)), [analytics, url])
  return href
}
