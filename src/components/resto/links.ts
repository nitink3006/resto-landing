export const AUTH_URL = "https://resto-sigma-three.vercel.app/login";

export const NAV_LINKS = [
  { label: "Workflow", href: "#workflow", id: "workflow" },
  { label: "Features", href: "#features", id: "features" },
  { label: "Workspaces", href: "#roles", id: "roles" },
  { label: "Pricing", href: "#pricing", id: "pricing" },
  { label: "Security", href: "#security", id: "security" },
  { label: "Demo", href: "#contact", id: "contact" },
] as const;

export const FOOTER_LEGAL_LINKS = [
  { label: "Privacy", to: "/privacy" },
  { label: "Terms", to: "/terms" },
  { label: "Refunds", to: "/refunds" },
] as const;
