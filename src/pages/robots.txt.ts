import type { APIRoute } from "astro";
import { siteConfig } from "../config/site";

export const GET: APIRoute = () => {
  const lines =
    siteConfig.isProductionIndexingEnabled && siteConfig.siteUrl
      ? [
          "User-agent: *",
          "Allow: /",
          "",
          `Sitemap: ${siteConfig.siteUrl}/sitemap-index.xml`,
        ]
      : ["User-agent: *", "Disallow: /"];

  return new Response(`${lines.join("\n")}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
};
