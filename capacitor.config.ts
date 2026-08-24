import type { CapacitorConfig } from "@capacitor/cli";

/**
 * Native shell for the neoviv field guide.
 *
 * The app is a live full-stack web app (server functions, auth, AI assistant),
 * so the native shell loads the published site via `server.url` instead of
 * bundling a static build. `webDir` ships only a tiny branded offline
 * fallback page (capacitor-shell/index.html).
 *
 * First-time setup (on a Mac with Xcode + CocoaPods):
 *   bun run cap:sync      # copies config + web assets into ios/
 *   bun run ios:open      # opens ios/App/App.xcworkspace in Xcode
 * Then in Xcode: pick your team, set version/build, archive, upload to
 * App Store Connect, add to TestFlight.
 */
const config: CapacitorConfig = {
  appId: "app.neoviv.guide",
  appName: "neoviv",
  webDir: "capacitor-shell",
  server: {
    // Published production URL — the shell renders this site.
    url: "https://project--b4d56084-db25-4a8d-8235-008590117720.lovable.app",
    cleartext: false,
  },
  ios: {
    scheme: "neoviv",
    // Paper background so overscroll never flashes white behind the app.
    backgroundColor: "#FCFAF7",
    contentInset: "always",
    allowsLinkPreview: false,
    // Let users leave the webview for external destinations (neoviv.app,
    // sms: links) instead of loading them inside the app.
    // External handling is automatic for target=_blank / sms: in Capacitor 8.
  },
};

export default config;
