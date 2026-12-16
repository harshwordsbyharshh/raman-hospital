import type { NavItem } from "../types/hospital";

export const PRIMARY_NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about/" },
  { label: "Specialities", href: "/specialities/" },
  { label: "Contact Us", href: "/contact/" },
] as const;

export const FOOTER_LEGAL_NAV_ITEMS: readonly NavItem[] = [
  { label: "Privacy Policy", href: "/privacy/" },
] as const;
