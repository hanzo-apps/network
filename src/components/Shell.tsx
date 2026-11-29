import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Footer from './Footer'
import Nav from './Nav'
import { applyHead } from '@/lib/applyHead'
import { headOf } from '@/lib/head'

/** The page frame every route shares: skip link, nav, content, footer. Sets the head (title, description, canonical, share tags) from lib/routes.ts; `routed` is the pages that exist, any other path gets the 404's head. */
export default function Shell({ routed }: { routed: readonly string[] }) {
  const { pathname } = useLocation()
  useEffect(() => {
    applyHead(headOf(pathname, routed))
  }, [pathname, routed])
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Nav />
      <main id="main"><Outlet /></main>
      <Footer />
    </>
  )
}
