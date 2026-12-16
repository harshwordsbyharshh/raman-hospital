// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

/**
 * @param {string | undefined} raw
 * @returns {string | undefined}
 */
function parseValidatedSiteUrl(raw) {
  const trimmed = raw?.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    const host = parsed.hostname.toLowerCase();
    if (
      parsed.protocol !== "https:" ||
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "::1" ||
      host.endsWith(".pages.dev")
    ) {
      return undefined;
    }
    return parsed.origin;
  } catch {
    return undefined;
  }
}

const siteUrl = parseValidatedSiteUrl(process.env.PUBLIC_SITE_URL);
const isProductionIndexingEnabled =
  process.env.PUBLIC_DEPLOY_ENV === "production" &&
  Boolean(siteUrl) &&
  process.env.PUBLIC_ENABLE_INDEXING === "true";

// https://astro.build/config
export default defineConfig({
  output: "static",
  trailingSlash: "always",
  devToolbar: {
    enabled: false,
  },
  ...(siteUrl ? { site: siteUrl } : {}),
  integrations: [
    // Enable sitemap generation only when production indexing is explicitly authorized.
    ...(isProductionIndexingEnabled
      ? [
          sitemap({
            filter: (page) =>
              !page.endsWith("/404/") &&
              !page.endsWith("/404.html") &&
              !page.endsWith("/privacy/"),
          }),
        ]
      : []),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
