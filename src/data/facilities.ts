import type { Facility } from "../types/hospital";

/**
 * Hospital infrastructure and facilities.
 * Specific facilities (e.g., ICU, OT, diagnostics, emergency) must never be
 * represented as confirmed without explicit client verification.
 */
export const facilities: readonly Facility[] = [
  {
    id: "facility-overview-placeholder",
    name: "Hospital Infrastructure (Pending Verification)",
    description:
      "Verified details of hospital facilities and patient amenities will be published after client confirmation.",
    image: undefined,
    imageStatus: "placeholder",
    verificationStatus: "placeholder",
  },
] as const;
