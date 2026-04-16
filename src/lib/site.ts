export const siteConfig = {
  name: "Margin Calculator",
  slug: "margin-calculator",
  description:
    "Free margin calculator to find profit margin, markup, revenue, cost, and profit in seconds.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://example.com",
  keywords: [
    "margin calculator",
    "profit margin calculator",
    "markup calculator",
    "gross margin calculator",
    "calculate margin",
    "pricing calculator",
  ],
  contactEmail: "hello@example.com",
};

export const navLinks = [
  { href: "/", label: "Calculator" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];
