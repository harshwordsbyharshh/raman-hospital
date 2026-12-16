import { siteConfig } from "../config/site";
import type { VerificationStatus } from "../types/hospital";

/**
 * Determines whether an item may be rendered for the current environment.
 * Local development and client-review preview builds may display placeholders;
 * public production builds only render confirmed records.
 */
export function isPublishable(
  status: VerificationStatus,
  allowPlaceholders: boolean = siteConfig.allowPlaceholders,
): boolean {
  if (allowPlaceholders) {
    return true;
  }

  return status === "confirmed";
}

export function filterPublishable<
  T extends { verificationStatus: VerificationStatus },
>(
  items: readonly T[],
  allowPlaceholders: boolean = siteConfig.allowPlaceholders,
): T[] {
  return items.filter((item) =>
    isPublishable(item.verificationStatus, allowPlaceholders),
  );
}
