import SkillBars from "@/components/about/SkillBars";
import Container from "@/components/Container";
import CTA from "@/components/CTASection";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/button";
import Eyebrow from "@/components/ui/eyebrow";
import Reveal from "@/components/ui/reveal";
import { breadcrumbJsonLd, pageMetadata, personJsonLd } from "@/lib/seo";
import { absoluteUrl, siteConfig } from "@/lib/site";
import {
  ArrowDownRight,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Layers3,
  MapPin,
  Sparkles,
  Wrench,
} from "lucide-react";
import Image from "next/image";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Motiur Rahman is a WordPress and frontend developer from Bangladesh, combining Elementor, React and Next.js to build modern, responsive business websites.",
  path: "/about",
  image: "/profile.jpg",
});

const journey = [
  {
    role: "WordPress & Frontend Developer",
    company: "SPPC Digital Agency",
    period: "Present",
    description:
      "Working on business websites, landing pages, responsive interfaces, and digital experiences shaped around client requirements and business goals.",
    icon: BriefcaseBusiness,
    current: true,
  },
  {
    role: "UI/UX & Website Development",
    company: "Independent Projects",
    period: "Ongoing",
    description:
      "Practicing modern website design, layout systems, interaction design, accessibility, and frontend development through practical projects.",
    icon: GraduationCap,
    current: false,
  },
  {
    role: "Freelance Web Developer",
    company: "Self-directed",
    period: "Building",
    description:
      "Building a portfolio, refining service offerings, and developing polished WordPress websites and custom frontend experiences.",
    icon: Sparkles,
    current: false,
  },
];

const skills = [
  { name: "WordPress & Elementor", percentage: 90 },
  { name: "Responsive UI Development", percentage: 85 },
  { name: "Frontend Development", percentage: 80 },
  { name: "Website Design & Layout", percentage: 80 },
  { name: "Performance Optimization", percentage: 70 },
];

const technologies = [
  { name: "WordPress", category: "CMS" },
  { name: "Elementor", category: "Page Builder" },
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Framework" },
  { name: "Tailwind CSS", category: "Styling" },
  { name: "GSAP", category: "Animation" },
];

const principles = [
  {
    number: "01",
    title: "Purpose before pixels",
    description: "Every design decision should help users understand the offer and take the next step.",
  },
  {
    number: "02",
    title: "Details make the difference",
    description: "Thoughtful spacing, typography, responsive layouts, and interactions make a website feel polished.",
  },
  {
    number: "03",
    title: "Built for real people",
    description: "A website should be accessible, easy to navigate, and useful across different devices.",
  },
];

const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  url: absoluteUrl("/about"),
  mainEntity: personJsonLd,
};

export default function AboutPage() {
  return (
    <div className="overflow-hidden py-10 sm:py-16">
      <JsonLd data={profileJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />

      <Container>
        <div className="mx-auto max-w-6xl">
          <Eyebrow marker="line" className="mb-10 sm:mb-14">
            About me / 01
          </Eyebrow>

          {/* Intro */}
          <div className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-14 lg:gap-20">
            <Reveal immediate y={35} className="relative mx-auto w-full max-w-md md:mx-0">
              <div aria-hidden className="absolute -bottom-2 -left-2 size-full rounded-2xl border border-border" />
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border bg-card">
                <Image
                  src="/profile.jpg"
                  alt={`${siteConfig.name}, ${siteConfig.jobTitle}`}
                  fill
                  priority
                  sizes="(max-width: 768px) 90vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 pt-20">
                  <p className="flex items-center gap-2 text-sm font-medium text-white">
                    <span aria-hidden className="size-2 rounded-full bg-white" />
                    Open to selected projects
                  </p>
                  <p className="mt-1 text-xs text-white/65">WordPress &amp; Frontend Development</p>
                </div>
              </div>
              <div className="absolute -right-3 top-5 flex items-center gap-2 rounded-full border border-border bg-card px-3 py-2 shadow-lg sm:-right-5">
                <Sparkles size={14} aria-hidden />
                <span className="text-xs font-medium">Design-minded developer</span>
              </div>
            </Reveal>

            <Reveal immediate delay={0.2} stagger={0.1}>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.16em]">
                <span aria-hidden className="size-1.5 rounded-full bg-foreground" />
                Hello, I&apos;m {siteConfig.name}
              </p>

              <h1 className="max-w-3xl text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-7xl">
                Designing thoughtful digital experiences, <span className="text-muted">one pixel at a time.</span>
              </h1>

              <div className="mt-7 space-y-4 text-sm leading-7 text-muted sm:text-base sm:leading-8">
                <p>
                  I&apos;m a WordPress and Frontend Developer focused on building modern, responsive websites that
                  communicate clearly and solve real business problems.
                </p>
                <p>
                  My work combines WordPress development with Elementor, website design, and frontend technologies like
                  React and Next.js. I enjoy turning ideas into useful digital experiences with thoughtful layouts and
                  smooth interactions.
                </p>
                <p>
                  I&apos;m continuously improving my skills through practical projects and hands-on experimentation. My
                  goal is to create websites that work well for both businesses and their users.
                </p>
              </div>

              <dl className="mt-8 grid gap-5 border-t border-border pt-6 sm:grid-cols-2">
                {[
                  { icon: MapPin, label: "Based in", value: siteConfig.location },
                  { icon: Code2, label: "Main focus", value: "WordPress & Frontend" },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <Icon size={17} aria-hidden className="mt-0.5 shrink-0 text-muted" />
                    <div>
                      <dt className="text-xs text-muted">{label}</dt>
                      <dd className="mt-1 text-sm font-medium">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button href="/contact" label="Let's talk" variant="primary" />
                <Button href="/projects" label="View my work" variant="secondary" />
              </div>
            </Reveal>
          </div>

          {/* Journey + skills */}
          <section className="mt-24 border-y border-border py-16 sm:mt-32 sm:py-20">
            <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
              <Reveal>
                <h2 className="mb-9 flex items-center gap-3 text-2xl font-bold tracking-tight sm:text-3xl">
                  <BriefcaseBusiness size={19} aria-hidden />
                  My journey<span className="text-muted">.</span>
                </h2>

                <Reveal as="ol" stagger={0.14} className="relative ml-2 border-l border-border pl-7">
                  {journey.map(({ icon: Icon, ...item }) => (
                    <li key={item.role} className="relative pb-10 last:pb-0">
                      <span
                        aria-hidden
                        className={`absolute -left-[34px] top-1 size-3.5 rounded-full border ${
                          item.current ? "border-foreground bg-foreground" : "border-border bg-background"
                        }`}
                      />
                      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                        <p className="flex items-center gap-2 text-xs text-muted">
                          <Icon size={15} aria-hidden />
                          {item.company}
                        </p>
                        <span className="rounded-full border border-border px-2.5 py-1 text-[10px] text-muted">
                          {item.period}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold tracking-tight">{item.role}</h3>
                      <p className="mt-3 text-sm leading-7 text-muted">{item.description}</p>
                    </li>
                  ))}
                </Reveal>
              </Reveal>

              <Reveal>
                <h2 className="mb-9 flex items-center gap-3 text-2xl font-bold tracking-tight sm:text-3xl">
                  <Layers3 size={19} aria-hidden />
                  Skills &amp; expertise<span className="text-muted">.</span>
                </h2>

                <div className="rounded-2xl border border-border p-5 sm:p-7">
                  <SkillBars skills={skills} />
                  <p className="mt-7 border-t border-border pt-5 text-xs leading-6 text-muted">
                    Skill levels are approximate self-assessments.
                  </p>
                </div>

                <h3 className="mb-5 mt-10 flex items-center gap-3 text-lg font-semibold">
                  <Wrench size={17} aria-hidden />
                  Tools &amp; technologies
                </h3>
                <Reveal as="ul" stagger={0.08} y={18} className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {technologies.map((tech) => (
                    <li
                      key={tech.name}
                      className="group rounded-xl border border-border p-4 transition-colors duration-300 hover:bg-foreground/[0.04]"
                    >
                      <Code2 size={18} aria-hidden className="mb-4 text-muted transition-colors group-hover:text-foreground" />
                      <p className="text-sm font-semibold">{tech.name}</p>
                      <p className="mt-1 text-xs text-muted">{tech.category}</p>
                    </li>
                  ))}
                </Reveal>
              </Reveal>
            </div>
          </section>

          {/* Principles */}
          <section aria-labelledby="principles-title" className="py-16 sm:py-24">
            <Reveal className="mb-10 max-w-2xl sm:mb-14">
              <Eyebrow className="mb-4">How I work / 02</Eyebrow>
              <h2 id="principles-title" className="text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                Good websites do more than look good.
              </h2>
              <p className="mt-5 max-w-xl text-sm leading-7 text-muted sm:text-base sm:leading-8">
                I approach each project with a focus on clarity, usability, and the real purpose behind the website.
              </p>
            </Reveal>

            <Reveal stagger={0.12} className="grid gap-4 md:grid-cols-3">
              {principles.map((principle) => (
                <article
                  key={principle.number}
                  className="group rounded-2xl border border-border p-6 transition-colors duration-300 hover:bg-foreground/[0.03] sm:p-8"
                >
                  <div className="mb-10 flex items-center justify-between">
                    <span className="text-xs tracking-[0.2em] text-muted">{principle.number}</span>
                    <ArrowDownRight
                      size={18}
                      aria-hidden
                      className="text-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1"
                    />
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight">{principle.title}</h3>
                  <p className="mt-4 text-sm leading-7 text-muted">{principle.description}</p>
                </article>
              ))}
            </Reveal>
          </section>

          <CTA
            withContainer={false}
            className="pb-10 sm:pb-16"
            title="Ready to build something meaningful?"
            description="Need a new business website, a landing page, or a better digital experience? Let's discuss your project."
            button={{ href: "/contact", label: "Get in touch" }}
          />
        </div>
      </Container>
    </div>
  );
}
