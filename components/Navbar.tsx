"use client";

import { navLinks } from "@/lib/site";
import { cn } from "@/lib/utils";
import { useLenis } from "lenis/react";
import { MenuIcon, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Container from "./Container";
import Button from "./ui/button";
import TextWave from "./ui/text-wave";
import Image from "next/image";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [lastPath, setLastPath] = useState<string | null>(null);
  const pathname = usePathname();
  const lenis = useLenis();

  // Close the mobile menu after navigation (adjust state during render,
  // not in an effect, to avoid an extra paint with the menu still open).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    if (isOpen) setIsOpen(false);
  }

  // Lock page scroll + allow Escape while the mobile menu is open.
  // Lock on <html>, NOT <body>: with Lenis putting overflow:clip on <html>,
  // body overflow:hidden turns <body> into its own scroll container, so the
  // sticky header (and the menu under it) snaps back to the top of the page
  // and is off-screen whenever the user has scrolled down.
  useEffect(() => {
    if (!isOpen) return;
    const root = document.documentElement;
    lenis?.stop();
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, lenis]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header className="sticky left-0 top-0 z-99 border-b border-b-border/20 bg-background/70 py-3 backdrop-blur-md">
      <Container>
        <nav aria-label="Main" className="relative flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-2xl font-semibold uppercase" aria-label="Motiur Rahman — Home">
            {/* <span aria-hidden className="size-3 animate-pulse rounded-full bg-accent motion-reduce:animate-none" /> */}
            <span><Image src="/profile.jpg" alt="Motiur Rahman" width={40} height={40} className="rounded-full" /></span>
            Motiur
          </Link>

          <ul className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  aria-current={isActive(link.href) ? "page" : undefined}
                  className={cn(
                    "text-lg font-medium transition-colors duration-300 hover:text-accent",
                    isActive(link.href) && "text-accent",
                  )}
                >
                  <TextWave>{link.label}</TextWave>
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Button href="/contact" label="Let's talk" variant="outline" />
          </div>

          <button
            type="button"
            className="-mr-2 flex size-11 items-center justify-center md:hidden"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X size={28} /> : <MenuIcon size={28} />}
          </button>
        </nav>
      </Container>

      {/* Mobile menu: always rendered so it can animate in/out with CSS. */}
      <div
        id="mobile-menu"
        inert={!isOpen}
        className={cn(
          "absolute inset-x-0 top-full h-[calc(100svh-100%)] bg-background/95 backdrop-blur-md md:hidden",
          "transition-[opacity,transform] duration-300 ease-out motion-reduce:transition-none",
          isOpen ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
        )}
      >
        <ul className="flex flex-col items-center gap-6 pt-12">
          {navLinks.map((link, i) => (
            <li
              key={link.href}
              style={{ transitionDelay: isOpen ? `${80 + i * 50}ms` : "0ms" }}
              className={cn(
                "transition-[opacity,transform] duration-300 motion-reduce:transition-none",
                isOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
              )}
            >
              <Link
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                onClick={() => setIsOpen(false)}
                className={cn("text-2xl font-light uppercase", isActive(link.href) && "text-accent")}
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li className="pt-6">
            <Button href="/contact" label="Let's talk" variant="outline" />
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Navbar;
