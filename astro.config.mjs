// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";

const siteUrl = process.env.PUBLIC_SITE_URL?.trim();

// https://astro.build/config
export default defineConfig({
  output: "static",
  trailingSlash: "always",
  devToolbar: {
    enabled: false,
  },
  ...(siteUrl ? { site: siteUrl } : {}),
  integrations: [
    // Enable sitemap generation only when the confirmed production domain is provided.
    ...(siteUrl
      ? [
          sitemap({
            filter: (page) =>
              !page.endsWith("/404/") && !page.endsWith("/404.html"),
          }),
        ]
      : []),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
