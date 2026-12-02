import Button from "@/components/ui/button";
import Eyebrow from "@/components/ui/eyebrow";
import Section from "@/components/ui/section";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

/** Shared 404 for unknown routes and for notFound() in blog/project pages. */
export default function NotFound() {
  return (
    <Section spacing="lg" className="flex min-h-[70svh] items-center">
      <Eyebrow className="text-accent">404 / Not found</Eyebrow>
      <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-6xl">This page doesn&apos;t exist.</h1>
      <p className="mt-5 max-w-lg leading-7 text-muted">It may have been moved, or the URL may be incorrect.</p>
      <div className="mt-8 flex flex-wrap gap-4">
        <Button href="/" label="Back home" variant="primary" />
        <Button href="/projects" label="See projects" variant="secondary" />
      </div>
    </Section>
  );
}
