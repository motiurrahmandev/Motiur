/**
 * Single source of truth for site-wide content: name, URLs, navigation and
 * contact details. Used by the navbar, footer, metadata, sitemap and JSON-LD.
 *
 * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://your-domain.com) so
 * canonical URLs, Open Graph tags and the sitemap point at the real domain.
 */
export const siteConfig = {
  name: "Motiur Rahman",
  shortName: "Motiur",
  jobTitle: "WordPress & Frontend Developer",
  description:
    "Motiur Rahman is a WordPress and frontend developer from Bangladesh building modern, responsive, high-performing websites for businesses, brands and startups.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  locale: "en_US",
  location: "Bangladesh",
  // TODO: replace placeholders with real details.
  email: "your@email.com",
  whatsapp: "https://wa.me/8801XXXXXXXXX",
  social: [] as { label: string; href: string }[],
  keywords: [
    "Motiur Rahman",
    "WordPress developer",
    "frontend developer",
    "web designer",
    "Next.js developer",
    "React developer",
    "Elementor",
    "landing page design",
    "Bangladesh",
  ],
} as const;

export type NavLink = { label: string; href: string; external?: boolean };

export const navLinks: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];

export const absoluteUrl = (path = "/") =>
  `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
