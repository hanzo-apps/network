import { useEffect, useState, type ReactNode } from "react";
import { BrowserRouter, Navigate, Routes, Route, useLocation } from "react-router";
import { Consent } from "./components/Consent";
import Chat from "./components/Chat";
import { Measure } from "./components/Measure";
import Scroll from "./components/Scroll";
import Shell from "./components/Shell";
import { Away } from "./components/Away";
import { LEGACY } from "./lib/routes";
import NotFound from "./pages/NotFound";
import { COMPONENTS, ROUTED } from "./pages";

// A full-page jump (to the chain's own sites, or hanzo.ai), drawn outside the page frame so nothing flashes.
const Leave = ({ to }: { to: string }) => {
  useEffect(() => window.location.replace(to), [to]);
  return null;
};

// An old hanzo.ai copy path: hand off to the same path there, query and hash intact.
const ToHanzo = ({ to }: { to: string }) => {
  const { search, hash } = useLocation();
  return <Leave to={`${to}${search}${hash}`} />;
};

/** The routes alone, so the server can render them inside a StaticRouter. */
export const AppRoutes = () => (
  <Routes>
    <Route element={<Shell routed={ROUTED} />}>
      {ROUTED.map((path) => {
        const Page = COMPONENTS[path];
        // caseSensitive: /Build is not /build. Its head would say 404 while its body said Build.
        return <Route key={path} path={path} caseSensitive element={<Page />} />;
      })}
      <Route path="*" element={<NotFound routed={ROUTED} />} />
    </Route>
    {LEGACY.map((l) => (
      <Route
        key={l.path}
        path={l.path}
        element={
          l.kind === "home" ? <Navigate to="/" replace /> :
          l.kind === "leave" ? <Leave to={l.to} /> :
          l.kind === "hanzo" ? <ToHanzo to={l.to} /> :
          <Away />
        }
      />
    ))}
  </Routes>
);

/** Renders its children after the first client render, so the server's HTML is the first client render. */
const ClientOnly = ({ children }: { children: ReactNode }) => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted ? <>{children}</> : null;
};

const App = () => (
  <BrowserRouter>
    <Measure>
      <Scroll />
      <AppRoutes />
      <ClientOnly>
        <Chat />
        <Consent />
      </ClientOnly>
    </Measure>
  </BrowserRouter>
);

export default App;
