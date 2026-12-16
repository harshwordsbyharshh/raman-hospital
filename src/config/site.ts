import type { DeployEnvironment, SiteConfig } from "../types/hospital";
import { hospitalConfig } from "./hospital";

const rawSiteUrl = import.meta.env.PUBLIC_SITE_URL?.trim();
const siteUrl = rawSiteUrl ? rawSiteUrl.replace(/\/+$/, "") : undefined;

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
