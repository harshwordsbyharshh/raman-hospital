import type { DeployEnvironment, SiteConfig } from "../types/hospital";
import { hospitalConfig } from "./hospital";

function parseValidatedProductionUrl(raw?: string): string | undefined {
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

const siteUrl = parseValidatedProductionUrl(import.meta.env.PUBLIC_SITE_URL);

function resolveDeployEnvironment(): DeployEnvironment {
  if (import.meta.env.DEV) {
    return "development";
  }

  if (import.meta.env.PUBLIC_DEPLOY_ENV === "production" && Boolean(siteUrl)) {
    return "production";
  }

  return "preview";
}

const deployEnv = resolveDeployEnvironment();

// Public indexing requires an explicit production environment, confirmed domain, and opt-in flag.
const isProductionIndexingEnabled =
  deployEnv === "production" &&
  Boolean(siteUrl) &&
  import.meta.env.PUBLIC_ENABLE_INDEXING === "true";

export const siteConfig: SiteConfig = {
  siteName: hospitalConfig.name.english,
  defaultLanguage: "en",
  deployEnv,
  allowPlaceholders: deployEnv !== "production",
  siteUrl,
  isProductionIndexingEnabled,
  robotsMetaContent: isProductionIndexingEnabled
    ? "index, follow"
    : "noindex, nofollow",
  defaultOgImagePath: "/social/og-default.png",
} as const;
