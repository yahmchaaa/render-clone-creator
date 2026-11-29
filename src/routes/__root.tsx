import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { lazy, useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { Droppy } from "../components/neoviv/Droppy";
import { Toaster } from "../components/ui/sonner";
import { useAccountBootstrap } from "../lib/account";

/** Creates the signed-in user's profile + membership rows once per session. */
function AccountBootstrap() {
  useAccountBootstrap();
  return null;
}

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="glass-card w-full max-w-md rounded-[24px] p-8 text-center">
        <h1 className="font-display text-7xl font-semibold text-foreground">404</h1>
        <h2 className="mt-4 font-display text-3xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="pressable inline-flex items-center justify-center rounded-2xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-teal-400"
          >
            Go home
          </Link>
          <Link
            to="/peptides"
            className="pressable ml-2 inline-flex items-center justify-center rounded-2xl border border-line/70 px-5 py-3 text-sm font-semibold text-foreground hover:border-teal-400/40"
          >
            Browse peptides
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "neoviv: drops of life" },
      {
        name: "description",
        content:
          "A plain-language field guide to peptides: profiles, categories, and a glossary. Educational reference only, not medical advice.",
      },
      { name: "author", content: "neoviv" },
      { property: "og:title", content: "neoviv: drops of life" },
      {
        property: "og:description",
        content:
          "A plain-language field guide to peptides: profiles, categories, and a glossary. Educational reference only, not medical advice.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "neoviv" },
      { property: "og:image", content: "https://render-clone-creator.lovable.app/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://render-clone-creator.lovable.app/og-image.png" },
      { name: "theme-color", content: "#070D12" },
      { name: "mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-capable", content: "yes" },
      { name: "apple-mobile-web-app-status-bar-style", content: "black-translucent" },
      { name: "apple-mobile-web-app-title", content: "neoviv" },
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", type: "image/png", href: "/favicon.png" },
      {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        href: "/icons/favicon-32.png",
      },
      { rel: "apple-touch-icon", href: "/icons/apple-touch-icon.png" },
      { rel: "manifest", href: "/manifest.webmanifest" },
      {
        rel: "apple-touch-startup-image",
        href: "/splash/launch-1290x2796.png",
        media:
          "(device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3)",
      },
      {
        rel: "apple-touch-startup-image",
        href: "/splash/launch-1179x2556.png",
        media:
          "(device-width: 393px) and (device-height: 852px) and (-webkit-device-pixel-ratio: 3)",
      },
      {
        rel: "apple-touch-startup-image",
        href: "/splash/launch-1170x2532.png",
        media:
          "(device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3)",
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600&family=Manrope:wght@400;600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: lazy(() => import("../components/neoviv/ErrorScreen")),
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        {/* Failsafe: if hydration ever stalls, fade the launch splash out with
            CSS only. It must not be removed from the DOM here, React owns that
            node and detaching it breaks hydration. */}
        <style
          dangerouslySetInnerHTML={{
            __html:
              "@keyframes nvSplashOut{0%,70%{opacity:1}100%{opacity:0;visibility:hidden}}#launch-splash[data-pending=\"true\"]{animation:nvSplashOut 4s ease forwards}",
          }}
        />
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  // Fade out the branded launch splash once the app has hydrated. React keeps
  // owning the node (never detach it by hand) so hydration stays consistent.
  const [hydrated, setHydrated] = useState(false);
  useEffect(() => {
    setHydrated(true);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Branded launch screen: paints from the initial HTML so the drop
          appears before JS/CSS, then fades once the app hydrates. */}
      <div
        id="launch-splash"
        aria-hidden="true"
        data-pending={hydrated ? "false" : "true"}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--paper)",
          transition: "opacity 320ms ease",
          opacity: hydrated ? 0 : 1,
          visibility: hydrated ? "hidden" : "visible",
          pointerEvents: "none",
        }}
      >
        <svg width="52" height="60" viewBox="0 0 24 28" fill="none" aria-hidden="true">
          <path
            d="M12 1C12 1 22 14.5 22 19.5C22 24.19 17.52 27.5 12 27.5C6.48 27.5 2 24.19 2 19.5C2 14.5 12 1 12 1Z"
            fill="url(#launchdrop)"
          />
          <defs>
            <linearGradient
              id="launchdrop"
              x1="4"
              y1="2"
              x2="20"
              y2="27"
              gradientUnits="userSpaceOnUse"
            >
              <stop stopColor="var(--teal-300)" />
              <stop offset="0.55" stopColor="var(--teal-500)" />
              <stop offset="1" stopColor="var(--teal-700)" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <AccountBootstrap />
      <Toaster position="top-center" />
      <Droppy />
    </QueryClientProvider>
  );
}
