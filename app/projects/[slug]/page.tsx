





import Container from "@/components/Container";
import CTA from "@/components/CTASection";
import JsonLd from "@/components/seo/JsonLd";
import Button from "@/components/ui/button";
import Eyebrow from "@/components/ui/eyebrow";
import Reveal from "@/components/ui/reveal";
import { projects } from "@/data/data";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { absoluteUrl } from "@/lib/site";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

const getProject = (slug: string) => projects.find((item) => item.slug === slug);

/** "https://modern-business.example.com/" -> "modern-business.example.com" */
const getHostname = (url?: string) => {
  if (!url) return "";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return "";
  }
};

const pad = (value: number) => String(value).padStart(2, "0");

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};

  return pageMetadata({
    title: `${project.title} — Case study`,
    description: project.description,
    path: `/projects/${project.slug}`,
    image: project.image,
    tags: project.stack,
  });
}

export default async function ProjectDetailsPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const url = absoluteUrl(`/projects/${project.slug}`);

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    image: project.image,
    url,
    dateCreated: project.year,
    genre: project.category,
    keywords: project.stack.join(", "),
    creator: { "@id": absoluteUrl("/#person") },
  };

  // Prev / next project (wraps around). Hidden when there is only one project.
  const index = projects.findIndex((item) => item.slug === project.slug);
  const hasSiblings = projects.length > 1;
  const prev = hasSiblings ? projects[(index - 1 + projects.length) % projects.length] : null;
  const next = hasSiblings ? projects[(index + 1) % projects.length] : null;

  // Both links are optional: a button only renders when its URL is set in data/data.ts.
  const hasLinks = Boolean(project.liveUrl || project.githubUrl);
  const hostname = getHostname(project.liveUrl) || `${project.slug}.com`;

  const facts = [
    { label: "Role", value: project.role },
    { label: "Timeline", value: project.duration },
    { label: "Year", value: project.year },
    { label: "Type", value: project.category },
  ];

  const results = project.results ?? [];
  const gallery = project.gallery ?? [];
  const process = project.process ?? [];

  return (
    <>
      <JsonLd data={projectJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Projects", path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ])}
      />

      <article className="overflow-clip">
        <Container>
          {/* Top bar: back link + project switcher */}
          <nav aria-label="Project navigation" className="flex items-center justify-between border-b border-border py-6">
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-foreground"
            >
              <ArrowLeft size={15} aria-hidden className="transition-transform group-hover:-translate-x-1" />
              All projects
            </Link>

            <div className="flex items-center gap-4 text-sm text-muted">
              <span className="tabular-nums">
                {pad(index + 1)} / {pad(projects.length)}
              </span>
              {prev && next && (
                <div className="flex items-center gap-1">
                  <Link
                    href={`/projects/${prev.slug}`}
                    aria-label={`Previous project: ${prev.title}`}
                    className="inline-flex size-9 items-center justify-center rounded-full border border-border transition-colors hover:bg-foreground hover:text-background"
                  >
                    <ArrowLeft size={15} aria-hidden />
                  </Link>
                  <Link
                    href={`/projects/${next.slug}`}
                    aria-label={`Next project: ${next.title}`}
                    className="inline-flex size-9 items-center justify-center rounded-full border border-border transition-colors hover:bg-foreground hover:text-background"
                  >
                    <ArrowRight size={15} aria-hidden />
                  </Link>
                </div>
              )}
            </div>
          </nav>

          {/* Hero: the one orchestrated entrance on the page */}
          <header className="pt-14 sm:pt-20 md:pt-28">
            <Reveal immediate stagger={0.12} y={40}>
              <Eyebrow marker="dot" className="mb-8">
                <span>{project.category}</span>
              </Eyebrow>

              <h1 className="max-w-5xl text-balance text-5xl font-semibold leading-[0.95] tracking-[-0.045em] sm:text-6xl md:text-7xl lg:text-8xl">
                {project.title}
              </h1>

              <div className="mt-10 grid gap-8 md:mt-14 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16">
                <p className="max-w-xl text-lg leading-8 text-muted sm:text-xl sm:leading-9">{project.description}</p>

                {hasLinks && (
                  <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                    {project.liveUrl && (
                      <Button
                        href={project.liveUrl}
                        label="Visit live site"
                        variant="primary"
                        ariaLabel={`Visit the live ${project.title} website (opens in a new tab)`}
                      />
                    )}
                    {project.githubUrl && (
                      <Button
                        href={project.githubUrl}
                        label="View source"
                        variant="outline"
                        ariaLabel={`View ${project.title} source code on GitHub (opens in a new tab)`}
                      />
                    )}
                  </div>
                )}
              </div>
            </Reveal>

            {/* Project facts */}
            <Reveal immediate delay={0.35} y={20} as="aside" className="mt-14 md:mt-20">
              <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-y border-border py-8 md:grid-cols-4">
                {facts.map((fact, i) => (
                  <div key={fact.label} className={i > 0 ? "md:border-l md:border-border md:pl-8" : ""}>
                    <dt className="text-sm text-muted">{fact.label}</dt>
                    <dd className="mt-2 text-base font-medium leading-snug sm:text-lg">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </header>

          {/* Main visual in a browser frame (LCP candidate) */}
          <Reveal immediate delay={0.5} y={30} className="mt-14 sm:mt-20">
            <figure className="overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-foreground/10">
              <div className="flex items-center gap-4 border-b border-border bg-card px-4 py-3">
                <div className="flex gap-1.5" aria-hidden>
                  <span className="size-2.5 rounded-full bg-red-400" />
                  <span className="size-2.5 rounded-full bg-yellow-400" />
                  <span className="size-2.5 rounded-full bg-green-400" />
                </div>
                <div className="mx-auto w-full max-w-sm truncate rounded-md bg-background px-3 py-1 text-center text-xs text-muted">
                  {hostname}
                </div>
                <span className="hidden w-[46px] sm:block" aria-hidden />
              </div>
              <Image
                src={project.image}
                width={1800}
                height={1100}
                alt={`${project.title} — website preview`}
                priority
                sizes="(max-width: 1280px) 100vw, 1248px"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </figure>
          </Reveal>

          {/* Results: show the outcome before the story (renders only if data exists) */}
          {results.length > 0 && (
            <section aria-labelledby="results-title" className="pt-20 sm:pt-28">
              <h2 id="results-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
                What changed
              </h2>
              <dl className="mt-10 grid gap-10 border-t border-border pt-10 sm:grid-cols-3 sm:gap-8">
                {results.map((result) => (
                  <div key={result.label}>
                    <dd className="text-5xl font-semibold tracking-[-0.04em] sm:text-6xl">{result.value}</dd>
                    <dt className="mt-3 max-w-[16rem] text-sm leading-6 text-muted">{result.label}</dt>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {/* Case study: sticky section index + long-form story */}
          <section aria-labelledby="case-title" className="py-20 sm:py-32">
            <div className="grid gap-12 lg:grid-cols-[240px_minmax(0,1fr)] lg:gap-20">
              <aside className="lg:sticky lg:top-24 lg:left-24 lg:self-start">
                <h2 id="case-title" className="text-2xl font-semibold tracking-tight sm:text-3xl">
                  The case study
                </h2>
                <p className="mt-3 max-w-xs text-sm leading-6 text-muted">
                  The thinking, decisions, and approach behind this work.
                </p>
                <ul className="mt-8 hidden border-l border-border lg:block">
                  {project.projectContent.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#section-${item.id}`}
                        className="-ml-px block border-l border-transparent py-2 pl-4 text-sm capitalize text-muted transition-colors hover:border-foreground hover:text-foreground"
                      >
                        {item.badge}
                      </a>
                    </li>
                  ))}
                </ul>
              </aside>

              <div>
                {project.projectContent.map((item, i) => (
                  <section
                    key={item.id}
                    id={`section-${item.id}`}
                    aria-labelledby={`section-title-${item.id}`}
                    className={`scroll-mt-24 py-12 md:py-16 ${i === 0 ? "pt-0 md:pt-0" : "border-t border-border"}`}
                  >
                    <p className="text-sm font-medium capitalize text-muted">{item.badge}</p>
                    <h3
                      id={`section-title-${item.id}`}
                      className="mt-4 max-w-2xl text-balance text-3xl font-semibold leading-[1.1] tracking-tight sm:text-5xl"
                    >
                      {item.title}
                    </h3>
                    <p className="mt-6 max-w-xl text-base leading-8 text-muted sm:text-lg sm:leading-9">
                      {item.description}
                    </p>
                  </section>
                ))}
              </div>
            </div>
          </section>

          {/* Process: a real sequence, so numbering is meaningful here */}
          {process.length > 0 && (
            <section
              aria-labelledby="process-title"
              className="rounded-2xl bg-foreground px-6 py-14 text-background sm:px-12 sm:py-20"
            >
              <h2 id="process-title" className="max-w-xl text-3xl font-semibold tracking-tight sm:text-5xl">
                How it came together
              </h2>
              <ol className="mt-12 grid gap-10 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                {process.map((step, i) => (
                  <li key={step} className="border-t border-background/25 pt-5">
                    <span className="text-sm tabular-nums text-background/60">{pad(i + 1)}</span>
                    <p className="mt-6 text-xl font-medium leading-snug">{step}</p>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {/* Gallery (renders only if data exists) */}
          {gallery.length > 0 && (
            <section aria-label="Project gallery" className="grid gap-4 pt-20 sm:gap-6 sm:pt-28 md:grid-cols-2">
              {gallery.map((shot, i) => (
                <figure key={shot.src} className={`overflow-hidden rounded-xl bg-card ${i === 0 ? "md:col-span-2" : ""}`}>
                  <Image
                    src={shot.src}
                    width={1600}
                    height={1000}
                    alt={shot.alt}
                    sizes={i === 0 ? "(max-width: 1280px) 100vw, 1248px" : "(max-width: 768px) 100vw, 612px"}
                    className="aspect-[16/10] w-full object-cover"
                  />
                  {shot.caption && <figcaption className="px-1 pt-3 text-sm text-muted">{shot.caption}</figcaption>}
                </figure>
              ))}
            </section>
          )}

          {/* Tech stack */}
          <section
            aria-labelledby="stack-title"
            className="mt-20 grid gap-6 border-y border-border py-12 sm:mt-28 sm:grid-cols-[240px_1fr] sm:gap-20"
          >
            <h2 id="stack-title" className="text-2xl font-semibold tracking-tight">
              Tools &amp; skills
            </h2>
            <ul className="flex flex-wrap gap-3">
              {project.stack.map((tech) => (
                <li key={tech} className="rounded-full border border-border px-4 py-2 text-sm">
                  {tech}
                </li>
              ))}
            </ul>
          </section>

          {/* Next project */}
          {next && (
            <Link
              href={`/projects/${next.slug}`}
              aria-label={`Next project: ${next.title}`}
              className="group grid items-center gap-10 py-16 sm:py-24 md:grid-cols-2 md:gap-16"
            >
              <div>
                <p className="text-sm text-muted">Next project</p>
                <h2 className="mt-4 text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
                  {next.title}
                </h2>
                <p className="mt-5 text-sm text-muted">
                  {next.category} · {next.year}
                </p>
                <span className="mt-8 inline-flex size-12 items-center justify-center rounded-full border border-border transition-colors group-hover:bg-foreground group-hover:text-background">
                  <ArrowUpRight size={18} aria-hidden />
                </span>
              </div>
              <div className="overflow-hidden rounded-xl bg-card">
                <Image
                  src={next.image}
                  width={1200}
                  height={800}
                  alt=""
                  sizes="(max-width: 768px) 100vw, 612px"
                  className="aspect-[3/2] w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
              </div>
            </Link>
          )}

          <CTA
            withContainer={false}
            tone="inverted"
            className="mb-16 sm:mb-24"
            eyebrow="What's next?"
            title={
              <>
                Have an idea?
                <br />
                Let&apos;s make it real.
              </>
            }
            description="I'm always interested in thoughtful projects, meaningful collaborations, and new challenges."
            footnote={`${project.title} / Case study`}
          />
        </Container>
      </article>
    </>
  );
}
