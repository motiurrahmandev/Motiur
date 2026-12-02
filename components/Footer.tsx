import { navLinks, siteConfig } from "@/lib/site";
import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import Container from "./Container";
import BackToTop from "./ui/back-to-top";
import FooterLinks, { type FooterLinkItem } from "./ui/footer-links";
import Reveal from "./ui/reveal";

const footerGroups: { title: string; links: FooterLinkItem[] }[] = [
  { title: "Quick links", links: navLinks.filter((l) => l.href !== "/contact") },
  {
    title: "Get in touch",
    links: [
      { label: "Contact me", href: "/contact" },
      { label: "Email", href: `mailto:${siteConfig.email}`, icon: Mail },
      { label: "WhatsApp", href: siteConfig.whatsapp, icon: MessageCircle, external: true },
    ],
  },
];

/** Server-rendered footer; only Reveal and BackToTop hydrate. */
export default function Footer() {
  return (
    <footer>
      <Container>
        <div className="border-t border-border/60 mask-l-from-60% mask-r-from-60%" />
        <div className="py-12 sm:py-16 md:py-20">
          <Reveal stagger={0.12} className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            <div>
              <Link href="/" aria-label={`${siteConfig.name} — Home`} className="group inline-flex items-center gap-2">
                <span className="text-3xl font-bold tracking-tight uppercase">{siteConfig.shortName}</span>
                <span className="flex size-7 items-center justify-center rounded-full border border-border text-xs font-semibold transition-colors duration-300 group-hover:bg-foreground group-hover:text-background">
                  R
                </span>
              </Link>
              <p className="mt-3 max-w-xs text-sm leading-6 text-muted">
                {siteConfig.jobTitle} crafting thoughtful designs and modern digital experiences.
              </p>
              <Link href="/contact" className="group mt-6 inline-flex items-center gap-2 text-sm font-medium">
                Let&apos;s work together
                <ArrowUpRight
                  size={16}
                  aria-hidden
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </Link>
            </div>

            {footerGroups.map((group) => (
              <FooterLinks key={group.title} title={group.title} links={group.links} />
            ))}

            <div>
              <h2 className="mb-5 text-sm font-semibold">Based in {siteConfig.location}</h2>
              <p className="max-w-xs text-sm leading-6 text-muted">
                Available for remote projects worldwide. Usually replies within 1–2 working days.
              </p>
              {siteConfig.social.length > 0 && (
                <FooterLinks title="Follow me" links={siteConfig.social.map((s) => ({ ...s, external: true }))} />
              )}
            </div>
          </Reveal>

          <div className="mt-12 h-px w-full bg-border sm:mt-16" />

          <div className="flex flex-col gap-4 pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
            <p>
              © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
            <BackToTop />
          </div>
        </div>
      </Container>
    </footer>
  );
}
