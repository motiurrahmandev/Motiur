import ContactForm from "@/components/contact/ContactForm";
import Container from "@/components/Container";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/button";
import Eyebrow from "@/components/ui/eyebrow";
import Reveal from "@/components/ui/reveal";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { ArrowDownRight, ArrowUpRight, Clock3, Mail, MapPin, MessageCircle } from "lucide-react";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Get in touch with Motiur Rahman about a WordPress website, landing page, redesign or custom frontend project. Replies within 1–2 working days.",
  path: "/contact",
});

const contactDetails = [
  { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}`, description: "For project inquiries" },
  { icon: MapPin, label: "Location", value: siteConfig.location, href: null, description: "Available for remote work" },
  { icon: Clock3, label: "Response time", value: "Within 1–2 days", href: null, description: "Usually on working days" },
];

const contactJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  url: absoluteUrl("/contact"),
  mainEntity: { "@id": absoluteUrl("/#person") },
};

export default function ContactPage() {
  return (
    <div className="overflow-hidden py-10 sm:py-16">
      <JsonLd data={contactJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />

      <Container>
        <div className="mx-auto max-w-6xl">
          <Reveal immediate stagger={0.12} as="header" className="mb-12 sm:mb-16">
            <Eyebrow marker="line" className="mb-7">Contact / 01</Eyebrow>

            <div className="grid gap-8 md:grid-cols-[1fr_280px] md:items-end">
              <div>
                <h1 className="max-w-4xl text-5xl font-bold leading-[0.98] tracking-tight sm:text-6xl lg:text-8xl">
                  Have a project
                  <br />
                  in <span className="text-muted">mind?</span> Let&apos;s talk.
                </h1>
                <p className="mt-7 max-w-2xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
                  Tell me a little about your idea. Whether you need a business website, a landing page, or a custom
                  frontend experience, I&apos;d love to hear what you&apos;re working on.
                </p>
              </div>

              <div className="border-t border-border pt-5 md:border-l md:border-t-0 md:pl-6">
                <Eyebrow>Have something in mind?</Eyebrow>
                <p className="mt-3 text-lg font-semibold">Let&apos;s make it happen.</p>
                <p className="mt-5 flex items-center gap-2 text-sm text-muted">
                  <span aria-hidden className="size-2 rounded-full bg-foreground" />
                  Open to selected projects
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-12">
            <Reveal as="section" aria-labelledby="form-title" className="rounded-2xl border border-border/60 bg-card p-5 sm:p-8 lg:p-10">
              <div className="mb-8 flex items-start justify-between gap-4">
                <div>
                  <Eyebrow>Project inquiry / 02</Eyebrow>
                  <h2 id="form-title" className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                    Tell me about your project.
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-muted">Fill out the details below to get started.</p>
                </div>
                <div aria-hidden className="hidden rounded-full border border-border p-3 sm:block">
                  <MessageCircle size={20} />
                </div>
              </div>
              <ContactForm />
            </Reveal>

            <aside className="space-y-8 lg:sticky lg:top-24">
              <Reveal>
                <Eyebrow>Contact information / 03</Eyebrow>
                <h2 className="mt-3 text-2xl font-semibold tracking-tight">Let&apos;s connect.</h2>
                <p className="mt-3 text-sm leading-7 text-muted">
                  Have a quick question or want to discuss an idea? Reach out using the details below.
                </p>
              </Reveal>

              <Reveal as="ul" stagger={0.12} className="space-y-3">
                {contactDetails.map(({ icon: Icon, label, value, href, description }) => {
                  const content = (
                    <div className="flex items-start gap-4 rounded-xl border border-border/60 p-4 transition-colors duration-300 hover:bg-foreground/[0.03]">
                      <div aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border">
                        <Icon size={17} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs text-muted">{label}</p>
                        <p className="mt-1 break-words text-sm font-medium">{value}</p>
                        <p className="mt-1 text-xs leading-5 text-muted">{description}</p>
                      </div>
                      {href && <ArrowUpRight size={15} aria-hidden className="ml-auto shrink-0 text-muted" />}
                    </div>
                  );
                  return <li key={label}>{href ? <a href={href}>{content}</a> : content}</li>;
                })}
              </Reveal>

              <Reveal className="rounded-2xl border border-border p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <Eyebrow>My approach</Eyebrow>
                  <ArrowDownRight size={17} aria-hidden />
                </div>
                <h3 className="mt-5 text-xl font-semibold">Good work starts with a conversation.</h3>
                <p className="mt-3 text-sm leading-7 text-muted">
                  First, we clarify your goals and requirements. Then we can discuss the right solution, timeline, and
                  next steps.
                </p>
              </Reveal>
            </aside>
          </div>

          <Reveal as="section" className="mt-20 border-t border-border pt-8 sm:mt-28">
            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
              <div>
                <Eyebrow>Prefer exploring first?</Eyebrow>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight">Take a look at my work.</h2>
              </div>
              <Button href="/projects" label="Explore projects" variant="outline" className="self-start sm:self-auto" />
            </div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
