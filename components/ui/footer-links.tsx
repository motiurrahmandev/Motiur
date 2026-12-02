import type { NavLink } from "@/lib/site";
import { ArrowUpRight, type LucideIcon } from "lucide-react";
import Link from "next/link";

export type FooterLinkItem = NavLink & { icon?: LucideIcon };

/** A titled column of footer links. */
export default function FooterLinks({ title, links }: { title: string; links: FooterLinkItem[] }) {
  return (
    <div>
      <h2 className="mb-5 text-sm font-semibold">{title}</h2>
      <ul className="space-y-3">
        {links.map(({ label, href, external, icon: Icon }) => (
          <li key={label}>
            <Link
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="group inline-flex min-h-6 items-center gap-2 text-sm text-muted transition-colors duration-300 hover:text-foreground"
            >
              {Icon && <Icon size={15} strokeWidth={1.7} aria-hidden />}
              <span>{label}</span>
              <ArrowUpRight
                size={13}
                aria-hidden
                className="-translate-x-1 translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
